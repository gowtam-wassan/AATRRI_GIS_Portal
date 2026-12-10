/**
 * Local data & API client for the AATRRI Geospatial Web GIS Portal.
 */

import { LOCAL_CATEGORIES, LOCAL_LAYERS } from "./local-layers.js?v=11";

export function getApiBaseUrl() {
  return "";
}

export async function checkHealth() {
  return {
    status: "ok",
    mode: "local",
    data_status: "local_ready",
  };
}

export async function fetchLayers({ category = "", search = "" } = {}) {
  let layers = [...LOCAL_LAYERS];
  if (category) {
    layers = layers.filter((l) => l.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    layers = layers.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q) ||
        (l.description || "").toLowerCase().includes(q)
    );
  }
  return {
    layers,
    categories: LOCAL_CATEGORIES,
    total: layers.length,
    validation_issues: [],
  };
}

export async function fetchLayerDetails(layerId) {
  return LOCAL_LAYERS.find((l) => l.id === layerId) || null;
}

export async function reloadCatalogue() {
  return fetchLayers();
}

export async function fetchVisualization() {
  return null;
}

export async function inspectLayerPoint() {
  return null;
}

export async function fetchTasks() {
  return { tasks: [] };
}

export async function cancelTask() {
  return { status: "cancelled" };
}

export async function submitImageExport() {
  throw new Error("Export requires backend server.");
}

export async function submitRasterExport() {
  throw new Error("Export requires backend server.");
}

export async function submitVectorExport() {
  throw new Error("Export requires backend server.");
}
