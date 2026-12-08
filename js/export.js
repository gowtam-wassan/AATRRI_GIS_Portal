/**
 * Client-side Cartographic Map Image Export (PNG/JPG with Title, Legend, North Arrow, Scale Bar)
 * and local GIS Data Export.
 */

import { showToast } from "./notifications.js";

function triggerDownload(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function haversineMeters(lon1, lat1, lon2, lat2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function niceScaleLength(meters) {
  const steps = [100, 250, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000];
  for (let i = steps.length - 1; i >= 0; i--) {
    if (steps[i] <= meters) return steps[i];
  }
  return 100;
}

function drawNorthArrow(ctx, cx, cy, size) {
  ctx.save();
  // Backing circle
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.78, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, size * 0.04);
  ctx.strokeStyle = "#18244c";
  ctx.stroke();

  // "N" label
  ctx.fillStyle = "#18244c";
  ctx.font = `700 ${Math.round(size * 0.34)}px "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("N", cx, cy - size * 0.48);

  // Left dark half of arrow
  const topY = cy - size * 0.28;
  const botY = cy + size * 0.45;
  const midY = cy + size * 0.25;
  const halfW = size * 0.22;

  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx - halfW, botY);
  ctx.lineTo(cx, midY);
  ctx.closePath();
  ctx.fillStyle = "#18244c";
  ctx.fill();

  // Right light half of arrow
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx + halfW, botY);
  ctx.lineTo(cx, midY);
  ctx.closePath();
  ctx.fillStyle = "#e2e8f0";
  ctx.fill();
  ctx.lineWidth = Math.max(1, size * 0.03);
  ctx.strokeStyle = "#18244c";
  ctx.stroke();
  ctx.restore();
}

function drawScaleBar(ctx, map, x, y, mapDrawW, scaleFactor) {
  const bounds = map.getBounds();
  const centerLat = (bounds.getNorth() + bounds.getSouth()) / 2;
  const totalMeters = haversineMeters(bounds.getWest(), centerLat, bounds.getEast(), centerLat);
  if (!Number.isFinite(totalMeters) || totalMeters <= 0) return;

  const targetMeters = totalMeters * 0.18;
  const barMeters = niceScaleLength(targetMeters);
  const barPx = (barMeters / totalMeters) * mapDrawW;
  const barH = Math.round(8 * scaleFactor);
  const pad = Math.round(10 * scaleFactor);
  const label = barMeters >= 1000 ? `${barMeters / 1000} km` : `${barMeters} m`;

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.strokeStyle = "#18244c";
  ctx.lineWidth = Math.max(1, scaleFactor);
  const boxW = barPx + pad * 2;
  const boxH = barH + pad * 2 + Math.round(16 * scaleFactor);
  ctx.fillRect(x, y - boxH, boxW, boxH);
  ctx.strokeRect(x, y - boxH, boxW, boxH);

  // Alternating black/white bar segments
  const segs = 4;
  const segW = barPx / segs;
  const barY = y - pad - barH;
  for (let i = 0; i < segs; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#18244c" : "#ffffff";
    ctx.fillRect(x + pad + i * segW, barY, segW, barH);
    ctx.strokeRect(x + pad + i * segW, barY, segW, barH);
  }

  ctx.fillStyle = "#18244c";
  ctx.font = `600 ${Math.round(12 * scaleFactor)}px "Segoe UI", sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("0", x + pad, barY - Math.round(3 * scaleFactor));
  ctx.textAlign = "right";
  ctx.fillText(label, x + pad + barPx, barY - Math.round(3 * scaleFactor));
  ctx.restore();
}

function getFilterSubtitle() {
  const s = document.getElementById("filter-state")?.value || "";
  const d = document.getElementById("filter-district")?.value || "";
  const b = document.getElementById("filter-block")?.value || "";
  const v = document.getElementById("filter-village")?.value || "";
  const parts = [];
  if (s) parts.push(`State: ${s}`);
  if (d) parts.push(`District: ${d}`);
  if (b) parts.push(`Block: ${b}`);
  if (v) parts.push(`Village: ${v}`);
  return parts.length ? parts.join("  |  ") : "All Study Areas (47 Villages)";
}

async function captureMapCanvas(map) {
  return new Promise((resolve) => {
    map.once("render", () => resolve(map.getCanvas()));
    map.triggerRepaint();
    setTimeout(() => resolve(map.getCanvas()), 120);
  });
}

function composeCartographicCanvas({ map, mapCanvas, layerManager, width, height, title }) {
  const out = document.createElement("canvas");
  out.width = width;
  out.height = height;
  const ctx = out.getContext("2d");
  const sf = width / 1920; // scale factor relative to 1080p

  // Background & outer neatline
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const margin = Math.round(28 * sf);
  const headerH = Math.round(82 * sf);
  const footerH = Math.round(38 * sf);
  const legendW = Math.round(360 * sf);
  const gap = Math.round(20 * sf);

  // Outer border
  ctx.strokeStyle = "#18244c";
  ctx.lineWidth = Math.max(2, Math.round(2.5 * sf));
  ctx.strokeRect(margin / 2, margin / 2, width - margin, height - margin);

  // Header
  ctx.fillStyle = "#18244c";
  ctx.font = `700 ${Math.round(30 * sf)}px "Segoe UI", sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(title, margin, margin);

  ctx.fillStyle = "#475569";
  ctx.font = `500 ${Math.round(15 * sf)}px "Segoe UI", sans-serif`;
  ctx.fillText(getFilterSubtitle(), margin, margin + Math.round(38 * sf));

  const dateStr = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
  ctx.textAlign = "right";
  ctx.fillText(`Exported: ${dateStr}`, width - margin, margin + Math.round(12 * sf));

  // Divider line
  const bodyTop = margin + headerH;
  ctx.beginPath();
  ctx.moveTo(margin, bodyTop - Math.round(10 * sf));
  ctx.lineTo(width - margin, bodyTop - Math.round(10 * sf));
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = Math.max(1, sf);
  ctx.stroke();

  // Map frame dimensions (middle)
  const mapX = margin;
  const mapY = bodyTop;
  const mapW = width - margin * 2 - legendW - gap;
  const mapH = height - bodyTop - margin - footerH;

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(mapX, mapY, mapW, mapH);

  // Draw live MapLibre canvas centered/covered inside map frame
  ctx.save();
  ctx.beginPath();
  ctx.rect(mapX, mapY, mapW, mapH);
  ctx.clip();

  const srcW = mapCanvas.width;
  const srcH = mapCanvas.height;
  const srcRatio = srcW / srcH;
  const dstRatio = mapW / mapH;
  let drawW = mapW;
  let drawH = mapH;
  let drawX = mapX;
  let drawY = mapY;
  if (srcRatio > dstRatio) {
    drawW = mapH * srcRatio;
    drawX = mapX - (drawW - mapW) / 2;
  } else {
    drawH = mapW / srcRatio;
    drawY = mapY - (drawH - mapH) / 2;
  }
  ctx.drawImage(mapCanvas, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Map frame border
  ctx.strokeStyle = "#18244c";
  ctx.lineWidth = Math.max(1.5, Math.round(2 * sf));
  ctx.strokeRect(mapX, mapY, mapW, mapH);

  // North Arrow (top-right inside map frame)
  drawNorthArrow(
    ctx,
    mapX + mapW - Math.round(48 * sf),
    mapY + Math.round(52 * sf),
    Math.round(36 * sf)
  );

  // Scale Bar (bottom-left inside map frame)
  drawScaleBar(
    ctx,
    map,
    mapX + Math.round(16 * sf),
    mapY + mapH - Math.round(14 * sf),
    mapW,
    sf
  );

  // Right Legend Panel
  const legX = mapX + mapW + gap;
  const legY = mapY;
  const legH = mapH;

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(legX, legY, legendW, legH);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = Math.max(1, sf);
  ctx.strokeRect(legX, legY, legendW, legH);

  const lPad = Math.round(16 * sf);
  let curY = legY + lPad;

  ctx.fillStyle = "#18244c";
  ctx.font = `700 ${Math.round(18 * sf)}px "Segoe UI", sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("LEGEND", legX + lPad, curY);
  curY += Math.round(30 * sf);

  const activeAssets = layerManager.getActiveAssets();
  const maxLegY = legY + legH - lPad;

  if (activeAssets.length === 0) {
    ctx.fillStyle = "#64748b";
    ctx.font = `400 ${Math.round(13 * sf)}px "Segoe UI", sans-serif`;
    ctx.fillText("No active layers.", legX + lPad, curY);
  } else {
    for (const asset of activeAssets) {
      if (curY > maxLegY - Math.round(28 * sf)) break;

      ctx.fillStyle = "#18244c";
      ctx.font = `700 ${Math.round(14 * sf)}px "Segoe UI", sans-serif`;
      ctx.fillText(asset.name, legX + lPad, curY, legendW - lPad * 2);
      curY += Math.round(22 * sf);

      const items = asset.legend?.items || [];
      const swatchSize = Math.round(14 * sf);
      for (let i = 0; i < items.length; i++) {
        if (curY > maxLegY - Math.round(20 * sf)) {
          ctx.fillStyle = "#64748b";
          ctx.font = `italic ${Math.round(12 * sf)}px "Segoe UI", sans-serif`;
          ctx.fillText(`+ ${items.length - i} more classes...`, legX + lPad, curY);
          curY += Math.round(18 * sf);
          break;
        }
        const item = items[i];
        ctx.fillStyle = item.color === "transparent" ? "#ffffff" : item.color;
        ctx.fillRect(legX + lPad, curY + Math.round(2 * sf), swatchSize, swatchSize);
        ctx.strokeStyle = item.stroke || "#334155";
        ctx.lineWidth = Math.max(1, item.color === "transparent" ? 2 * sf : sf);
        ctx.strokeRect(legX + lPad, curY + Math.round(2 * sf), swatchSize, swatchSize);

        ctx.fillStyle = "#1e293b";
        ctx.font = `400 ${Math.round(12.5 * sf)}px "Segoe UI", sans-serif`;
        ctx.fillText(
          item.label,
          legX + lPad + swatchSize + Math.round(10 * sf),
          curY + Math.round(1 * sf),
          legendW - lPad * 2 - swatchSize - Math.round(12 * sf)
        );
        curY += Math.round(20 * sf);
      }
      curY += Math.round(10 * sf);
    }
  }

  // Footer
  const bounds = map.getBounds();
  const extText = `Extent: ${bounds.getWest().toFixed(4)}°E, ${bounds.getSouth().toFixed(4)}°N to ${bounds.getEast().toFixed(4)}°E, ${bounds.getNorth().toFixed(4)}°N   |   CRS: EPSG:4326`;
  ctx.fillStyle = "#475569";
  ctx.font = `500 ${Math.round(12 * sf)}px "Segoe UI", sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText(extText, margin, height - Math.round(14 * sf));

  ctx.textAlign = "right";
  ctx.fillText("AATRRI Web GIS Portal", width - margin, height - Math.round(14 * sf));

  return out;
}

export function initExportPanel({ map, layerManager }) {
  const container = document.getElementById("export-panel-container");
  if (!container) return;

  container.innerHTML = `
    <div class="export-group">
      <h4>Map Image Export (JPG / PNG)</h4>
      <div class="form-field">
        <label for="img-format">Format</label>
        <select id="img-format">
          <option value="png">PNG (High Quality)</option>
          <option value="jpg">JPG / JPEG</option>
        </select>
      </div>
      <div class="form-field">
        <label for="img-preset">Resolution</label>
        <select id="img-preset">
          <option value="1920x1080">1920 x 1080 (Full HD)</option>
          <option value="3840x2160">3840 x 2160 (4K UHD)</option>
          <option value="1280x720">1280 x 720 (HD)</option>
        </select>
      </div>
      <div class="form-field">
        <label for="img-title">Map Title</label>
        <input id="img-title" type="text" value="AATRRI Geospatial Map" />
      </div>
      <div class="form-field">
        <label><input id="img-worldfile" type="checkbox" /> Include World File (.pgw/.jgw)</label>
      </div>
      <button id="btn-export-image" class="btn-primary" type="button">Export Map Image</button>
    </div>

    <div class="export-group">
      <h4>Local GIS Data Download</h4>
      <div class="form-field">
        <label for="data-layer-select">Target Layer</label>
        <select id="data-layer-select"></select>
      </div>
      <button id="btn-export-data" class="btn-primary" type="button">Download Layer File</button>
    </div>
  `;

  const layerSelect = document.getElementById("data-layer-select");
  const refreshLayerOptions = () => {
    if (!layerSelect || !window.portalCatalog?.catalogue?.layers) return;
    const layers = window.portalCatalog.catalogue.layers;
    layerSelect.innerHTML = layers
      .map((l) => `<option value="${l.id}">${l.name} (${l.type})</option>`)
      .join("");
  };

  document.querySelector('[data-tab="export"]')?.addEventListener("click", refreshLayerOptions);

  document.getElementById("btn-export-image")?.addEventListener("click", async () => {
    const fmt = document.getElementById("img-format").value;
    const [w, h] = document.getElementById("img-preset").value.split("x").map(Number);
    const title = (document.getElementById("img-title").value || "AATRRI Geospatial Map").trim();
    const includeWorldFile = document.getElementById("img-worldfile").checked;

    try {
      const mapCanvas = await captureMapCanvas(map);
      const composed = composeCartographicCanvas({
        map,
        mapCanvas,
        layerManager,
        width: w,
        height: h,
        title,
      });

      const mime = fmt === "jpg" ? "image/jpeg" : "image/png";
      const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "map_export";
      const dataUrl = composed.toDataURL(mime, 0.95);
      triggerDownload(dataUrl, `${safeName}.${fmt}`);

      if (includeWorldFile) {
        const b = map.getBounds();
        const pxX = (b.getEast() - b.getWest()) / w;
        const pxY = -(b.getNorth() - b.getSouth()) / h;
        const wf = `${pxX}\n0\n0\n${pxY}\n${b.getWest()}\n${b.getNorth()}\n`;
        const wfExt = fmt === "jpg" ? "jgw" : "pgw";
        const blobUrl = URL.createObjectURL(new Blob([wf], { type: "text/plain" }));
        triggerDownload(blobUrl, `${safeName}.${wfExt}`);
      }

      showToast(`Exported ${safeName}.${fmt} with title, legend & north arrow.`, "success");
    } catch (err) {
      showToast(
        `Export blocked by browser CORS on current basemap (${err.message}). Try switching basemap to CartoDB Positron or OSM.`,
        "error",
        6000
      );
    }
  });

  document.getElementById("btn-export-data")?.addEventListener("click", () => {
    refreshLayerOptions();
    const layerId = layerSelect?.value;
    const layer = window.portalCatalog?.catalogue?.layers?.find((l) => l.id === layerId);
    if (!layer) return;
    const ext = layer.type === "raster" ? "png" : "geojson";
    triggerDownload(layer.url, `${layer.id}.${ext}`);
    showToast(`Downloading ${layer.name}...`, "success");
  });
}
