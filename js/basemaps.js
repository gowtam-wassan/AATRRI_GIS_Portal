/**
 * Basemap switcher using MapLibre raster sources.
 */

const BASEMAPS = {
  google_satellite: {
    name: "Google Satellite",
    tiles: [
      "https://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      "https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      "https://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
    ],
    attribution: "Map data © Google",
    maxzoom: 20,
  },
  google_hybrid: {
    name: "Google Hybrid (Labels)",
    tiles: [
      "https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
      "https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
      "https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
      "https://mt3.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
    ],
    attribution: "Map data © Google",
    maxzoom: 20,
  },
  esri_satellite: {
    name: "Satellite Imagery (Esri)",
    tiles: [
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    ],
    attribution: "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics",
    maxzoom: 18,
  },
  osm_standard: {
    name: "OpenStreetMap Standard",
    tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
    attribution: "© OpenStreetMap contributors",
    maxzoom: 19,
  },
  carto_positron: {
    name: "CartoDB Positron (Light)",
    tiles: [
      "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
      "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
      "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
    ],
    attribution: "© OpenStreetMap contributors © CARTO",
    maxzoom: 19,
  },
  opentopomap: {
    name: "OpenTopoMap",
    tiles: [
      "https://a.tile.opentopomap.org/{z}/{x}/{y}.png",
      "https://b.tile.opentopomap.org/{z}/{x}/{y}.png",
      "https://c.tile.opentopomap.org/{z}/{x}/{y}.png",
    ],
    attribution: "Map data: © OpenStreetMap contributors, SRTM | © OpenTopoMap",
    maxzoom: 17,
  },
};

export function initBasemapSwitcher(map) {
  const select = document.getElementById("basemap-select");
  if (!select) return;

  select.addEventListener("change", () => {
    const bm = BASEMAPS[select.value];
    if (!bm) return;

    const currentLayerIds = (map.getStyle()?.layers || []).map((l) => l.id);
    const firstOverlayId = currentLayerIds.find((id) => id.startsWith("local-layer-"));

    if (map.getLayer("basemap-active")) {
      map.removeLayer("basemap-active");
    }
    if (map.getLayer("basemap-google_satellite")) {
      map.removeLayer("basemap-google_satellite");
    }
    if (map.getLayer("basemap-esri_satellite")) {
      map.removeLayer("basemap-esri_satellite");
    }
    if (map.getLayer("basemap-osm_standard")) {
      map.removeLayer("basemap-osm_standard");
    }
    if (map.getSource("basemap-active")) {
      map.removeSource("basemap-active");
    }

    map.addSource("basemap-active", {
      type: "raster",
      tiles: bm.tiles,
      tileSize: 256,
      maxzoom: bm.maxzoom,
      attribution: bm.attribution,
    });

    map.addLayer(
      {
        id: "basemap-active",
        type: "raster",
        source: "basemap-active",
      },
      firstOverlayId || undefined
    );
  });
}

