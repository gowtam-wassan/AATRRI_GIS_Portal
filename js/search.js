/**
 * Search helper: supports layer filtering and jumping to "lon, lat" coordinates.
 */

import { showToast } from "./notifications.js";

export function initCoordinateJump(map) {
  const input = document.getElementById("global-search-input");
  if (!input) return;

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const raw = input.value.trim();
    const match = raw.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) return;

    const lon = parseFloat(match[1]);
    const lat = parseFloat(match[2]);
    if (lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90) {
      map.flyTo({ center: [lon, lat], zoom: 11 });
      showToast(`Jumped to (${lon.toFixed(4)}, ${lat.toFixed(4)})`, "info", 2500);
    }
  });
}

