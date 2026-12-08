/**
 * Export panel UI for Map Image (JPG/PNG) and GIS Data (Raster/Vector) exports.
 */

import {
  submitImageExport,
  submitRasterExport,
  submitVectorExport,
} from "./api.js";
import { showToast } from "./notifications.js";

export function initExportPanel({ map, layerManager, areaSelection, taskManager }) {
  const container = document.getElementById("export-panel-container");
  if (!container) return;

  container.innerHTML = `
    <div class="export-group">
      <h4>Map Image Export (JPG / PNG)</h4>
      <div class="form-field">
        <label for="img-format">Format</label>
        <select id="img-format">
          <option value="png">PNG</option>
          <option value="jpg">JPG / JPEG</option>
        </select>
      </div>
      <div class="form-field">
        <label for="img-preset">Resolution</label>
        <select id="img-preset">
          <option value="1920x1080">1920 x 1080 (Full HD)</option>
          <option value="3840x2160">3840 x 2160 (4K UHD)</option>
        </select>
      </div>
      <div class="form-field">
        <label for="img-title">Map Title</label>
        <input id="img-title" type="text" value="Geospatial Portal Map" />
      </div>
      <div class="form-field">
        <label><input id="img-worldfile" type="checkbox" /> Include World File (.jgw/.pgw + .prj)</label>
      </div>
      <button id="btn-export-image" class="btn-primary" type="button">Export Map Image</button>
    </div>

    <div class="export-group">
      <h4>GIS Data Export (Raster / Vector)</h4>
      <div class="form-field">
        <label for="data-layer-select">Target Layer</label>
        <select id="data-layer-select"></select>
      </div>
      <div class="form-field">
        <label for="data-format">Format</label>
        <select id="data-format">
          <option value="geotiff">GeoTIFF (Raster)</option>
          <option value="cog">Cloud Optimized GeoTIFF (Raster)</option>
          <option value="geojson">GeoJSON (Vector)</option>
          <option value="kml">KML (Vector)</option>
          <option value="kmz">KMZ (Vector)</option>
          <option value="shapefile">ESRI Shapefile ZIP (Vector)</option>
          <option value="gpkg">GeoPackage (Vector)</option>
          <option value="csv">CSV (Vector)</option>
        </select>
      </div>
      <div class="form-field">
        <label for="data-crs">Output CRS</label>
        <input id="data-crs" type="text" value="EPSG:4326" />
      </div>
      <div class="form-field">
        <label for="data-scale">Raster Scale (meters)</label>
        <input id="data-scale" type="number" value="30" min="1" max="10000" />
      </div>
      <button id="btn-export-data" class="btn-primary" type="button">Export GIS Dataset</button>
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

  // Populate whenever Export tab is clicked
  document.querySelector('[data-tab="export"]')?.addEventListener("click", refreshLayerOptions);

  document.getElementById("btn-export-image")?.addEventListener("click", async () => {
    const bounds = map.getBounds();
    const extent = [
      bounds.getWest(),
      bounds.getSouth(),
      bounds.getEast(),
      bounds.getNorth(),
    ];
    const [w, h] = document.getElementById("img-preset").value.split("x").map(Number);

    try {
      const task = await submitImageExport({
        layer_ids: layerManager.getActiveAssets().map((a) => a.id),
        format: document.getElementById("img-format").value,
        extent,
        aoi_geometry: areaSelection.getAOIGeometry(),
        width: w,
        height: h,
        title: document.getElementById("img-title").value || "Geospatial Portal Map",
        include_world_file: document.getElementById("img-worldfile").checked,
      });
      showToast(`Image export queued (${task.task_id})`, "success");
      taskManager.openDrawer();
      taskManager.refresh();
    } catch (err) {
      showToast(`Export failed: ${err.message}`, "error");
    }
  });

  document.getElementById("btn-export-data")?.addEventListener("click", async () => {
    refreshLayerOptions();
    const layerId = layerSelect?.value;
    const fmt = document.getElementById("data-format").value;
    const crs = document.getElementById("data-crs").value.trim() || "EPSG:4326";
    const scale = Number(document.getElementById("data-scale").value) || 30;
    const aoi = areaSelection.getAOIGeometry();

    const bounds = map.getBounds();
    const extent = [
      bounds.getWest(),
      bounds.getSouth(),
      bounds.getEast(),
      bounds.getNorth(),
    ];

    try {
      const isRaster = fmt === "geotiff" || fmt === "cog";
      const task = isRaster
        ? await submitRasterExport({
            layer_id: layerId,
            format: fmt,
            aoi_geometry: aoi,
            extent: aoi ? null : extent,
            crs,
            scale,
          })
        : await submitVectorExport({
            layer_id: layerId,
            format: fmt,
            aoi_geometry: aoi,
            crs,
          });
      showToast(`Data export queued (${task.task_id})`, "success");
      taskManager.openDrawer();
      taskManager.refresh();
    } catch (err) {
      showToast(`Export failed: ${err.message}`, "error");
    }
  });
}

