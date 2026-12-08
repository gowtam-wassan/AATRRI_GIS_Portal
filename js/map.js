/**
 * MapLibre GL JS initialization, controls, and coordinate readout.
 */

const DEFAULT_CENTER = [78.5, 20.5];
const DEFAULT_ZOOM = 5;

const INITIAL_BASEMAP_STYLE = {
  version: 8,
  sources: {
    google_satellite: {
      type: "raster",
      tiles: [
        "https://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
        "https://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      ],
      tileSize: 256,
      maxzoom: 20,
      attribution: "Map data © Google",
    },
  },
  layers: [
    {
      id: "basemap-google_satellite",
      type: "raster",
      source: "google_satellite",
      minzoom: 0,
      maxzoom: 20,
    },
  ],
};

export function initMap(containerId = "map") {
  if (typeof maplibregl === "undefined") {
    throw new Error("MapLibre GL JS failed to load.");
  }

  const map = new maplibregl.Map({
    container: containerId,
    style: INITIAL_BASEMAP_STYLE,
    center: DEFAULT_CENTER,
    zoom: DEFAULT_ZOOM,
    preserveDrawingBuffer: true,
  });

  map.on("load", () => {
    map.resize();
  });

  map.on("error", (e) => {
    if (e?.error?.message) {
      console.warn("MapLibre error:", e.error.message);
    }
  });

  // Navigation (zoom + compass) & Fullscreen
  map.addControl(new maplibregl.NavigationControl(), "top-right");
  map.addControl(new maplibregl.FullscreenControl(), "top-right");

  // Scale bar
  map.addControl(
    new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }),
    "bottom-left"
  );

  // Mouse coordinate display
  const coordEl = document.getElementById("coord-display");
  if (coordEl) {
    map.on("mousemove", (e) => {
      const lng = e.lngLat.lng.toFixed(5);
      const lat = e.lngLat.lat.toFixed(5);
      coordEl.textContent = `Lon: ${lng} , Lat: ${lat}`;
    });
  }

  // Map reset button
  const resetBtn = document.getElementById("btn-reset-map");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      map.flyTo({ center: DEFAULT_CENTER, zoom: DEFAULT_ZOOM, bearing: 0, pitch: 0 });
    });
  }

  return map;
}

