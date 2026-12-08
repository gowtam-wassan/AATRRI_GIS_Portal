/**
 * Open-source MapLibre AOI drawing tools (Polygon, Rectangle, Line, Point, Clear).
 */

import { showToast } from "./notifications.js";

const DRAW_SOURCE_ID = "aoi-draw-source";

export class DrawingManager {
  constructor(map, areaSelection) {
    this.map = map;
    this.areaSelection = areaSelection;
    this.mode = null; // 'polygon' | 'rect' | 'line' | 'point' | null
    this.coords = [];
    this.buttons = {
      polygon: document.getElementById("btn-draw-polygon"),
      rect: document.getElementById("btn-draw-rect"),
      line: document.getElementById("btn-draw-line"),
      point: document.getElementById("btn-draw-point"),
      clear: document.getElementById("btn-clear-draw"),
    };

    this._initLayers();
    this._bindEvents();
  }

  isDrawing() {
    return this.mode !== null;
  }

  _initLayers() {
    const setup = () => {
      if (this.map.getSource(DRAW_SOURCE_ID)) return;
      this.map.addSource(DRAW_SOURCE_ID, {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
      });

      this.map.addLayer({
        id: "aoi-draw-fill",
        type: "fill",
        source: DRAW_SOURCE_ID,
        filter: ["==", "$type", "Polygon"],
        paint: {
          "fill-color": "#e7bc91",
          "fill-opacity": 0.3,
        },
      });

      this.map.addLayer({
        id: "aoi-draw-line",
        type: "line",
        source: DRAW_SOURCE_ID,
        paint: {
          "line-color": "#18244c",
          "line-width": 2,
        },
      });

      this.map.addLayer({
        id: "aoi-draw-point",
        type: "circle",
        source: DRAW_SOURCE_ID,
        filter: ["==", "$type", "Point"],
        paint: {
          "circle-radius": 5,
          "circle-color": "#18244c",
          "circle-stroke-width": 2,
          "circle-stroke-color": "#ffffff",
        },
      });
    };

    if (this.map.isStyleLoaded()) {
      setup();
    } else {
      this.map.on("load", setup);
    }
  }

  _setMode(nextMode) {
    this.mode = this.mode === nextMode ? null : nextMode;
    this.coords = [];
    Object.entries(this.buttons).forEach(([key, btn]) => {
      if (btn && key !== "clear") {
        btn.classList.toggle("tool-btn--active", key === this.mode);
      }
    });
    this.map.getCanvas().style.cursor = this.mode ? "crosshair" : "";

    if (this.mode === "polygon") {
      showToast("Click vertices on the map; double-click to finish polygon.", "info", 3000);
    } else if (this.mode === "rect") {
      showToast("Click two opposite corners to draw a rectangle.", "info", 3000);
    } else if (this.mode === "line") {
      showToast("Click points on the map; double-click to finish line.", "info", 3000);
    } else if (this.mode === "point") {
      showToast("Click on the map to place a point.", "info", 2500);
    }
  }

  _updateSource(feature) {
    const src = this.map.getSource(DRAW_SOURCE_ID);
    if (!src) return;
    src.setData({
      type: "FeatureCollection",
      features: feature ? [feature] : [],
    });
  }

  clear() {
    this.coords = [];
    this._setMode(null);
    this._updateSource(null);
    this.areaSelection.clearAOI();
  }

  _bindEvents() {
    this.buttons.polygon?.addEventListener("click", () => this._setMode("polygon"));
    this.buttons.rect?.addEventListener("click", () => this._setMode("rect"));
    this.buttons.line?.addEventListener("click", () => this._setMode("line"));
    this.buttons.point?.addEventListener("click", () => this._setMode("point"));
    this.buttons.clear?.addEventListener("click", () => this.clear());

    this.map.on("click", (e) => {
      if (!this.mode) return;
      const pt = [e.lngLat.lng, e.lngLat.lat];

      if (this.mode === "point") {
        const feature = {
          type: "Feature",
          properties: {},
          geometry: { type: "Point", coordinates: pt },
        };
        this._updateSource(feature);
        this.areaSelection.setAOI(feature);
        this._setMode(null);
        return;
      }

      if (this.mode === "rect") {
        this.coords.push(pt);
        if (this.coords.length === 2) {
          const [[x1, y1], [x2, y2]] = this.coords;
          const ring = [
            [x1, y1],
            [x2, y1],
            [x2, y2],
            [x1, y2],
            [x1, y1],
          ];
          const feature = {
            type: "Feature",
            properties: {},
            geometry: { type: "Polygon", coordinates: [ring] },
          };
          this._updateSource(feature);
          this.areaSelection.setAOI(feature);
          this._setMode(null);
        }
        return;
      }

      this.coords.push(pt);
      if (this.mode === "line" && this.coords.length >= 2) {
        this._updateSource({
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: this.coords },
        });
      } else if (this.mode === "polygon" && this.coords.length >= 3) {
        this._updateSource({
          type: "Feature",
          properties: {},
          geometry: { type: "Polygon", coordinates: [[...this.coords, this.coords[0]]] },
        });
      }
    });

    this.map.on("dblclick", (e) => {
      if (this.mode !== "polygon" && this.mode !== "line") return;
      e.preventDefault();

      if (this.mode === "polygon" && this.coords.length >= 3) {
        const feature = {
          type: "Feature",
          properties: {},
          geometry: { type: "Polygon", coordinates: [[...this.coords, this.coords[0]]] },
        };
        this._updateSource(feature);
        this.areaSelection.setAOI(feature);
        this._setMode(null);
      } else if (this.mode === "line" && this.coords.length >= 2) {
        const feature = {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: this.coords },
        };
        this._updateSource(feature);
        this.areaSelection.setAOI(feature);
        this._setMode(null);
      }
    });
  }
}

