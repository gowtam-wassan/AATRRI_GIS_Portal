/**
 * MapLibre GeoJSON layer manager: loading, styling, visibility, opacity, filtering, and bounds.
 */

import { renderLegends } from "./legend.js";
import { showToast } from "./notifications.js";

export function computeGeoJsonBounds(geojson) {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  const extendCoord = (coord) => {
    if (!Array.isArray(coord) || coord.length < 2) return;
    const [lng, lat] = coord;
    if (typeof lng === "number" && typeof lat === "number") {
      if (lng < minLng) minLng = lng;
      if (lat < minLat) minLat = lat;
      if (lng > maxLng) maxLng = lng;
      if (lat > maxLat) maxLat = lat;
    }
  };

  const walkCoords = (coords) => {
    if (!Array.isArray(coords) || coords.length === 0) return;
    if (typeof coords[0] === "number") {
      extendCoord(coords);
    } else {
      for (const item of coords) walkCoords(item);
    }
  };

  for (const feature of geojson?.features || []) {
    if (feature?.geometry?.coordinates) {
      walkCoords(feature.geometry.coordinates);
    }
  }

  if (!Number.isFinite(minLng)) return null;
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

function buildColorExpression(style) {
  if (!style || style.mode !== "categorized" || !style.categories?.length) {
    return style?.color || "#3b82f6";
  }
  const expr = ["match", ["get", style.property]];
  for (const cat of style.categories) {
    expr.push(cat.value, cat.color);
  }
  expr.push(style.defaultColor || "#94a3b8");
  return expr;
}

function buildLineWidthExpression(style) {
  if (style?.lineWidthProperty === "strahler") {
    return [
      "match",
      ["get", "strahler"],
      1, 1.0,
      2, 1.6,
      3, 2.2,
      4, 3.0,
      5, 3.8,
      1.5,
    ];
  }
  return style?.lineWidth || 2;
}

export class LayerManager {
  constructor(map, { onLayerDataLoaded } = {}) {
    this.map = map;
    this.activeLayers = new Map(); // layerId -> { asset, opacity, visible, sublayerIds, filter }
    this.dataCache = new Map(); // layerId -> GeoJSON FeatureCollection
    this.selectedLayerId = null;
    this.filterActive = false;
    this.onLayerDataLoaded = onLayerDataLoaded || (() => {});
  }

  setFilterActive(isActive) {
    this.filterActive = Boolean(isActive);
  }

  ensureVillageOnTop() {
    const topLayers = [
      "local-layer-aatrri_villages-fill",
      "local-layer-aatrri_villages-outline",
      "local-layer-aatrri_villages-label",
      "aoi-draw-fill",
      "aoi-draw-line",
      "aoi-draw-point",
      "aoi-draw-vertex",
    ];
    for (const id of topLayers) {
      if (this.map.getLayer(id)) {
        this.map.moveLayer(id);
      }
    }
  }

  async loadGeoJson(asset) {
    if (this.dataCache.has(asset.id)) {
      return this.dataCache.get(asset.id);
    }
    const response = await fetch(asset.url);
    if (!response.ok) {
      throw new Error(`Failed to load ${asset.url} (HTTP ${response.status})`);
    }
    const geojson = await response.json();
    this.dataCache.set(asset.id, geojson);
    this.onLayerDataLoaded(asset.id, geojson);
    return geojson;
  }

  getLayerData(layerId) {
    return this.dataCache.get(layerId) || null;
  }

  fitToFeatures(features, options = {}) {
    const bounds = computeGeoJsonBounds({ type: "FeatureCollection", features });
    if (!bounds) return;
    this.map.fitBounds(bounds, {
      padding: options.padding ?? 48,
      maxZoom: options.maxZoom ?? 13,
      duration: options.duration ?? 700,
    });
  }

  async toggleLayer(asset, visible) {
    if (!visible) {
      this.removeLayer(asset.id);
      return;
    }

    if (this.activeLayers.has(asset.id)) {
      const entry = this.activeLayers.get(asset.id);
      for (const id of entry.sublayerIds) {
        if (this.map.getLayer(id)) {
          this.map.setLayoutProperty(id, "visibility", "visible");
        }
      }
      entry.visible = true;
      this.ensureVillageOnTop();
      this.refreshInspectorAndLegend();
      return;
    }

    try {
      const sourceId = `local-source-${asset.id}`;
      const sublayerIds = [];
      const opacity = asset.opacity ?? (asset.type === "raster" ? 0.78 : 0.6);

      if (asset.type === "raster") {
        const addRasterToMap = () => {
          if (!this.map.getSource(sourceId)) {
            if (asset.tileUrl) {
              this.map.addSource(sourceId, {
                type: "raster",
                tiles: [asset.tileUrl],
                tileSize: 256,
                minzoom: asset.minzoom ?? 6,
                maxzoom: asset.maxzoom ?? 14,
              });
            } else {
              this.map.addSource(sourceId, {
                type: "image",
                url: asset.url,
                coordinates: asset.coordinates,
              });
            }
          }

          const rasterId = `local-layer-${asset.id}-raster`;
          if (!this.map.getLayer(rasterId)) {
            const firstVectorLayer = (this.map.getStyle()?.layers || []).find(
              (l) => l.id.startsWith("local-layer-") && !l.id.endsWith("-raster")
            );
            this.map.addLayer(
              {
                id: rasterId,
                type: "raster",
                source: sourceId,
                paint: {
                  "raster-opacity": opacity,
                  "raster-resampling": "nearest",
                },
              },
              firstVectorLayer?.id || undefined
            );
          }
          sublayerIds.push(rasterId);
          this.ensureVillageOnTop();

          if (!this.filterActive && !this.activeLayers.has("aatrri_villages") && Array.isArray(asset.coordinates) && asset.coordinates.length === 4) {
            const lngs = asset.coordinates.map((c) => c[0]);
            const lats = asset.coordinates.map((c) => c[1]);
            this.map.fitBounds(
              [
                [Math.min(...lngs), Math.min(...lats)],
                [Math.max(...lngs), Math.max(...lats)],
              ],
              { padding: 40, maxZoom: 10, duration: 700 }
            );
          }
        };

        this.activeLayers.set(asset.id, {
          asset,
          opacity,
          visible: true,
          sublayerIds,
          filter: null,
          skipFit: false,
        });
        this.selectedLayerId = asset.id;

        if (this.map.isStyleLoaded()) {
          addRasterToMap();
        } else {
          this.map.once("load", addRasterToMap);
        }

        this.refreshInspectorAndLegend();
        return;
      }

      const geojson = await this.loadGeoJson(asset);

      const addToMap = () => {
        if (!this.map.getSource(sourceId)) {
          this.map.addSource(sourceId, {
            type: "geojson",
            data: geojson,
          });
        }

        const colorExpr = buildColorExpression(asset.style);

        if (asset.geometryType === "polygon") {
          const fillId = `local-layer-${asset.id}-fill`;
          const outlineId = `local-layer-${asset.id}-outline`;
          const isNoFill = Boolean(asset.style?.noFill);
          if (!this.map.getLayer(fillId)) {
            this.map.addLayer({
              id: fillId,
              type: "fill",
              source: sourceId,
              paint: {
                "fill-color": isNoFill ? "rgba(0,0,0,0)" : colorExpr,
                "fill-opacity": isNoFill ? 0 : opacity,
              },
            });
          }
          sublayerIds.push(fillId);

          if (!this.map.getLayer(outlineId)) {
            this.map.addLayer({
              id: outlineId,
              type: "line",
              source: sourceId,
              paint: {
                "line-color": isNoFill ? colorExpr : asset.style?.outlineColor || "#ffffff",
                "line-width": asset.style?.outlineWidth || 1.2,
                "line-opacity": isNoFill ? opacity : Math.min(1, opacity + 0.35),
              },
            });
          }
          sublayerIds.push(outlineId);
        } else if (asset.geometryType === "line") {
          const lineId = `local-layer-${asset.id}-line`;
          if (!this.map.getLayer(lineId)) {
            this.map.addLayer({
              id: lineId,
              type: "line",
              source: sourceId,
              layout: {
                "line-join": "round",
                "line-cap": "round",
              },
              paint: {
                "line-color": colorExpr,
                "line-width": buildLineWidthExpression(asset.style),
                "line-opacity": opacity,
              },
            });
          }
          sublayerIds.push(lineId);
        } else if (asset.geometryType === "point") {
          const circleId = `local-layer-${asset.id}-circle`;
          if (!this.map.getLayer(circleId)) {
            this.map.addLayer({
              id: circleId,
              type: "circle",
              source: sourceId,
              paint: {
                "circle-radius": asset.style?.radius || 6,
                "circle-color": colorExpr,
                "circle-stroke-color": asset.style?.strokeColor || "#ffffff",
                "circle-stroke-width": asset.style?.strokeWidth || 1.5,
                "circle-opacity": opacity,
              },
            });
          }
          sublayerIds.push(circleId);
        }

        if (asset.labelField) {
          const labelId = `local-layer-${asset.id}-label`;
          if (!this.map.getLayer(labelId)) {
            this.map.addLayer({
              id: labelId,
              type: "symbol",
              source: sourceId,
              minzoom: asset.geometryType === "point" ? 9 : 10,
              layout: {
                "text-field": ["get", asset.labelField],
                "text-size": 11,
                "text-anchor": asset.geometryType === "point" ? "top" : "center",
                "text-offset": asset.geometryType === "point" ? [0, 0.8] : [0, 0],
                "text-allow-overlap": false,
              },
              paint: {
                "text-color": "#0f172a",
                "text-halo-color": "#ffffff",
                "text-halo-width": 1.5,
              },
            });
          }
          sublayerIds.push(labelId);
        }

        // Apply pending filter if one was set before layer finished loading
        const entry = this.activeLayers.get(asset.id);
        if (entry?.filter) {
          for (const id of sublayerIds) {
            if (this.map.getLayer(id)) {
              this.map.setFilter(id, entry.filter);
            }
          }
        }

        this.ensureVillageOnTop();

        const shouldFit =
          !this.filterActive &&
          !entry?.skipFit &&
          (asset.id === "aatrri_villages" || !this.activeLayers.has("aatrri_villages"));
        if (shouldFit) {
          this.fitToFeatures(geojson.features, { maxZoom: 12 });
        }
      };

      const entry = {
        asset,
        opacity,
        visible: true,
        sublayerIds,
        filter: null,
        skipFit: false,
      };
      this.activeLayers.set(asset.id, entry);
      this.selectedLayerId = asset.id;

      if (this.map.isStyleLoaded()) {
        addToMap();
      } else {
        this.map.once("load", addToMap);
      }

      this.refreshInspectorAndLegend();
    } catch (err) {
      showToast(`Could not load '${asset.name}': ${err.message}`, "error", 5000);
    }
  }

  removeLayer(layerId) {
    const entry = this.activeLayers.get(layerId);
    if (entry) {
      for (const id of entry.sublayerIds) {
        if (this.map.getLayer(id)) {
          this.map.removeLayer(id);
        }
      }
    }
    const sourceId = `local-source-${layerId}`;
    if (this.map.getSource(sourceId)) {
      this.map.removeSource(sourceId);
    }
    this.activeLayers.delete(layerId);
    if (this.selectedLayerId === layerId) {
      const keys = Array.from(this.activeLayers.keys());
      this.selectedLayerId = keys.length ? keys[keys.length - 1] : null;
    }
    this.refreshInspectorAndLegend();
  }

  applyFilter(layerId, filterExpr) {
    const entry = this.activeLayers.get(layerId);
    if (!entry) return;
    entry.filter = filterExpr;
    for (const id of entry.sublayerIds) {
      if (this.map.getLayer(id)) {
        this.map.setFilter(id, filterExpr || null);
      }
    }
  }

  setOpacity(layerId, opacity) {
    const entry = this.activeLayers.get(layerId);
    if (!entry) return;
    entry.opacity = opacity;

    const fillId = `local-layer-${layerId}-fill`;
    const outlineId = `local-layer-${layerId}-outline`;
    const lineId = `local-layer-${layerId}-line`;
    const circleId = `local-layer-${layerId}-circle`;
    const rasterId = `local-layer-${layerId}-raster`;

    if (this.map.getLayer(rasterId)) {
      this.map.setPaintProperty(rasterId, "raster-opacity", opacity);
    }

    if (this.map.getLayer(fillId) && !entry.asset?.style?.noFill) {
      this.map.setPaintProperty(fillId, "fill-opacity", opacity);
    }
    if (this.map.getLayer(outlineId)) {
      this.map.setPaintProperty(
        outlineId,
        "line-opacity",
        entry.asset?.style?.noFill ? opacity : Math.min(1, opacity + 0.35)
      );
    }
    if (this.map.getLayer(lineId)) {
      this.map.setPaintProperty(lineId, "line-opacity", opacity);
    }
    if (this.map.getLayer(circleId)) {
      this.map.setPaintProperty(circleId, "circle-opacity", opacity);
    }
  }

  selectLayer(asset) {
    this.selectedLayerId = asset.id;
    this.renderInspector(asset);
  }

  getActiveAssets() {
    return Array.from(this.activeLayers.values()).map((entry) => entry.asset);
  }

  getInteractiveLayerIds() {
    const overlayIds = [];
    const villageIds = [];
    for (const entry of this.activeLayers.values()) {
      for (const id of entry.sublayerIds) {
        if (!id.endsWith("-label") && !id.endsWith("-outline") && !id.endsWith("-raster")) {
          if (entry.asset.id === "aatrri_villages") {
            villageIds.push(id);
          } else {
            overlayIds.push(id);
          }
        }
      }
    }
    // Query active overlay layers first so clicking inside a village shows active layer data
    return [...overlayIds, ...villageIds];
  }

  refreshInspectorAndLegend() {
    const activeAssets = this.getActiveAssets();
    renderLegends(activeAssets);

    if (this.selectedLayerId && this.activeLayers.has(this.selectedLayerId)) {
      this.renderInspector(this.activeLayers.get(this.selectedLayerId).asset);
    } else if (activeAssets.length === 0) {
      const infoEl = document.getElementById("active-layer-info");
      if (infoEl) {
        infoEl.innerHTML = `<p class="muted-text">Select a layer from the catalogue to view details and adjust opacity.</p>`;
      }
    }
  }

  renderInspector(asset) {
    const infoEl = document.getElementById("active-layer-info");
    if (!infoEl) return;

    const activeEntry = this.activeLayers.get(asset.id);
    const currentOpacity = activeEntry ? activeEntry.opacity : asset.opacity ?? 0.6;
    const metaText =
      asset.type === "raster"
        ? `Type: <strong>raster</strong> | Style: <strong>QML</strong> | CRS: ${asset.crs}`
        : `Geometry: <strong>${asset.geometryType}</strong> | Features: <strong>${
            this.dataCache.get(asset.id)?.features?.length != null
              ? `${this.dataCache.get(asset.id).features.length} features`
              : "Not loaded"
          }</strong> | CRS: ${asset.crs}`;

    infoEl.innerHTML = `
      <strong>${asset.name}</strong>
      <p class="muted-text" style="margin-top:4px;">${asset.description || "No description."}</p>
      <p class="muted-text" style="margin-top:6px;">
        ${metaText}
      </p>
      <div class="opacity-control">
        <label for="inspector-opacity-slider">
          <span>Opacity</span>
          <span id="inspector-opacity-value">${Math.round(currentOpacity * 100)}%</span>
        </label>
        <input
          id="inspector-opacity-slider"
          type="range"
          min="0"
          max="1"
          step="0.05"
          value="${currentOpacity}"
          ${activeEntry ? "" : "disabled"}
        />
      </div>
    `;

    const slider = document.getElementById("inspector-opacity-slider");
    const valEl = document.getElementById("inspector-opacity-value");
    slider?.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (valEl) valEl.textContent = `${Math.round(val * 100)}%`;
      this.setOpacity(asset.id, val);
    });
  }
}
