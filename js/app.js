/**
 * Main application bootstrap for the Geospatial Web GIS Portal.
 */

import { checkHealth } from "./api.js?v=11";
import { AreaSelectionManager } from "./area-selection.js?v=11";
import { initBasemapSwitcher } from "./basemaps.js";
import { DrawingManager } from "./drawing.js?v=11";
import { initExportPanel } from "./export.js?v=11";
import { LayerCatalog } from "./layer-catalog.js?v=11";
import { LayerManager } from "./layer-manager.js?v=11";
import { LocationFilter } from "./location-filter.js";
import { initMap } from "./map.js";
import { showToast } from "./notifications.js";
import { initCoordinateJump } from "./search.js";
import { TaskManager } from "./task-manager.js";

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function initUiToggles() {
  const leftSidebar = document.getElementById("left-sidebar");
  const rightPanel = document.getElementById("right-panel");
  const taskDrawer = document.getElementById("task-drawer");

  document.getElementById("btn-toggle-sidebar")?.addEventListener("click", () => {
    leftSidebar?.classList.toggle("sidebar--collapsed");
  });

  document.getElementById("btn-toggle-right-panel")?.addEventListener("click", () => {
    rightPanel?.classList.toggle("sidebar--collapsed");
  });

  document.getElementById("btn-toggle-tasks")?.addEventListener("click", () => {
    taskDrawer?.classList.toggle("hidden");
  });

  document.getElementById("btn-close-tasks")?.addEventListener("click", () => {
    taskDrawer?.classList.add("hidden");
  });

  document.getElementById("btn-help")?.addEventListener("click", () => {
    showToast("Use the left catalogue to toggle layers and the right panel to inspect or export.", "info", 5000);
  });

  // Right panel tabs
  const tabs = document.querySelectorAll(".panel-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.remove("panel-tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("panel-tab--active");
      tab.setAttribute("aria-selected", "true");

      document.querySelectorAll(".tab-content").forEach((panel) => {
        panel.classList.remove("tab-content--active");
      });
      document.getElementById(`tab-${target}`)?.classList.add("tab-content--active");
    });
  });
}

async function updateConnectionStatus() {
  const pill = document.getElementById("connection-status");
  const textEl = document.getElementById("connection-status-text");
  if (!pill || !textEl) return;

  try {
    await checkHealth();
    pill.classList.remove("status-pill--checking", "status-pill--error", "status-pill--warning");
    pill.classList.add("status-pill--connected");
    textEl.textContent = "Local GeoJSON Ready";
  } catch (err) {
    pill.classList.remove("status-pill--checking", "status-pill--connected", "status-pill--warning");
    pill.classList.add("status-pill--error");
    textEl.textContent = "Data Error";
    showToast(`Data initialization failed: ${err.message}`, "error");
  }
}

function formatFeaturePopup(layerId, props) {
  const rows = [];
  const add = (label, key) => {
    const val = props?.[key];
    if (val !== null && val !== undefined && String(val).trim() !== "") {
      rows.push(`<tr><td style="padding:2px 8px 2px 0;color:#5c6575;">${label}</td><td style="padding:2px 0;font-weight:600;">${val}</td></tr>`);
    }
  };

  if (layerId.includes("aatrri_villages")) {
    add("Village", "village");
    add("Block", "block");
    add("District", "district");
    add("State", "state_name");
    add("Population", "total_popu");
    add("Households", "total_hous");
    add("Area (ha)", "total_geog");
  } else if (layerId.includes("aatrri_village_locations")) {
    add("Village", "Name of the Village");
    add("GP", "Name of the GP");
    add("Cluster", "Name of the Cluster");
    add("Block", "Block");
    add("District", "District");
    add("State", "State");
  } else if (layerId.includes("gwr")) {
    add("Class", "CLASS");
    add("Block", "BLOCK");
    add("District", "DISTRICT");
    add("Stage (%)", "Stage_of_G");
  } else if (layerId.includes("major_aquifers")) {
    add("Aquifer", "aquifer");
    add("System", "system");
    add("MBGL", "mbgl");
  } else if (layerId.includes("lithology")) {
    add("Lithology", "lithologic");
    add("Formation", "formation");
    add("Age", "age");
  } else if (layerId.includes("geology")) {
    add("Index / Unit", "index_");
    add("Supergroup", "supergroup");
    add("Group", "group_");
    add("Stratigraphy", "stratigrap_new");
    add("Age", "age");
  } else if (layerId.includes("geomorphology")) {
    add("Landform", "descriptio");
    add("Code", "GEOMORPHOL");
  } else if (layerId.includes("lineaments")) {
    add("Type", "l2descript");
    add("Category", "l1descript");
    add("Form", "lineament_form");
  } else if (layerId.includes("drainage_network")) {
    add("Strahler Order", "strahler");
    add("Upstream (km²)", "upstream_km2");
  } else if (layerId.includes("watersheds")) {
    add("MWS ID", "mws_id");
    add("Area (ha)", "area_ha");
  } else if (layerId.includes("waterbodies")) {
    add("Name", "wbname");
    add("Type", "setname");
    add("Area (ha)", "area_ha");
  }

  if (rows.length === 0) {
    Object.entries(props || {})
      .slice(0, 6)
      .forEach(([k, v]) => {
        if (v !== null && v !== undefined && String(v).trim() !== "") {
          rows.push(`<tr><td style="padding:2px 8px 2px 0;color:#5c6575;">${k}</td><td style="padding:2px 0;font-weight:600;">${v}</td></tr>`);
        }
      });
  }

  return `<table style="border-collapse:collapse;font-size:12px;margin-top:4px;">${rows.join("")}</table>`;
}

document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initUiToggles();

  let map = null;
  try {
    map = initMap("map");
    window.portalMap = map;
  } catch (err) {
    showToast(err.message, "error", 6000);
    const mapEl = document.getElementById("map");
    if (mapEl) {
      mapEl.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:24px;text-align:center;color:#18244c;"><div><h3>Map library failed to load</h3><p>${err.message} Check your internet connection or CDN access (cdn.jsdelivr.net).</p></div></div>`;
    }
  }

  updateConnectionStatus();

  const areaSelection = new AreaSelectionManager();
  const taskManager = new TaskManager();
  let locationFilter = null;
  const layerManager = map
    ? new LayerManager(map, {
        onLayerDataLoaded: (layerId, geojson) => {
          if (layerId === "aatrri_villages" && locationFilter) {
            locationFilter.init(geojson);
          }
        },
      })
    : null;

  locationFilter = new LocationFilter({ layerManager });
  window.portalFilter = locationFilter;
  window.portalArea = areaSelection;
  window.portalTasks = taskManager;
  window.portalLayers = layerManager;

  const catalog = new LayerCatalog({
    onLayerToggle: (layer, visible) => {
      if (layerManager) {
        layerManager.toggleLayer(layer, visible);
      }
    },
    onLayerSelect: (layer) => {
      if (layerManager) {
        layerManager.selectLayer(layer);
      }
    },
  });
  window.portalCatalog = catalog;

  if (map) {
    initBasemapSwitcher(map);
    initCoordinateJump(map);

    const drawing = new DrawingManager(map, areaSelection);
    window.portalDrawing = drawing;

    initExportPanel({ map, layerManager, areaSelection, taskManager });

    // Feature info popup when clicking map outside drawing mode
    map.on("click", (e) => {
      if (drawing.isDrawing()) return;
      const interactiveIds = layerManager.getInteractiveLayerIds();
      if (interactiveIds.length === 0) return;

      const features = map.queryRenderedFeatures(e.point, { layers: interactiveIds });
      if (!features || features.length === 0) return;

      // Group first hit per active layer, prioritizing non-village overlay layers first
      const seenLayers = new Set();
      const orderedHits = [];
      for (const feat of features) {
        const lid = feat.layer.id;
        if (seenLayers.has(lid)) continue;
        seenLayers.add(lid);
        orderedHits.push(feat);
      }
      orderedHits.sort((a, b) => {
        const aIsVillage = a.layer.id.includes("aatrri_villages") ? 1 : 0;
        const bIsVillage = b.layer.id.includes("aatrri_villages") ? 1 : 0;
        return aIsVillage - bIsVillage;
      });

      const sections = orderedHits.slice(0, 4).map((feat) => {
        const baseId = feat.layer.id.replace(/^local-layer-/, "").replace(/-(fill|line|circle)$/, "");
        const asset = layerManager.activeLayers.get(baseId)?.asset;
        const title =
          feat.properties?.village ||
          feat.properties?.["Name of the Village"] ||
          asset?.name ||
          baseId;
        const subtitle =
          asset?.name && title !== asset.name
            ? `<div style="font-size:11px;color:#5c6575;">${asset.name}</div>`
            : "";
        return `<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #e5e7eb;">
          <strong>${title}</strong>${subtitle}
          ${formatFeaturePopup(feat.layer.id, feat.properties)}
        </div>`;
      });

      new maplibregl.Popup({ maxWidth: "320px" })
        .setLngLat(e.lngLat)
        .setHTML(`<div style="max-height:260px;overflow-y:auto;">${sections.join("")}</div>`)
        .addTo(map);
    });

    map.on("mousemove", (e) => {
      if (drawing.isDrawing()) {
        map.getCanvas().style.cursor = "crosshair";
        return;
      }
      const interactiveIds = layerManager.getInteractiveLayerIds();
      if (interactiveIds.length === 0) {
        map.getCanvas().style.cursor = "";
        return;
      }
      const features = map.queryRenderedFeatures(e.point, { layers: interactiveIds });
      map.getCanvas().style.cursor = features.length > 0 ? "pointer" : "";
    });

    catalog.load().catch((err) => {
      showToast(`Failed to load layer catalog: ${err.message}`, "error", 6000);
    });
  } else {
    catalog.load().catch(() => {});
  }

  taskManager.refresh();
});
