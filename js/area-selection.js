/**
 * Area of Interest (AOI) state, geodesic area calculation, and multi-unit display.
 */

const EARTH_RADIUS_M = 6378137.0;

/**
 * Compute approximate spherical polygon area in square meters using the shoelace formula.
 */
export function computePolygonAreaSqM(ring) {
  if (!Array.isArray(ring) || ring.length < 3) return 0;
  let area = 0;
  const toRad = Math.PI / 180;
  for (let i = 0; i < ring.length; i++) {
    const [lon1, lat1] = ring[i];
    const [lon2, lat2] = ring[(i + 1) % ring.length];
    area +=
      (lon2 - lon1) *
      toRad *
      (2 + Math.sin(lat1 * toRad) + Math.sin(lat2 * toRad));
  }
  return Math.abs((area * EARTH_RADIUS_M * EARTH_RADIUS_M) / 2.0);
}

export function formatArea(sqm, unit) {
  switch (unit) {
    case "acres":
      return `${(sqm / 4046.8564224).toFixed(2)} ac`;
    case "sqkm":
      return `${(sqm / 1_000_000).toFixed(3)} km²`;
    case "sqm":
      return `${Math.round(sqm).toLocaleString()} m²`;
    case "ha":
    default:
      return `${(sqm / 10_000).toFixed(2)} ha`;
  }
}

export class AreaSelectionManager {
  constructor() {
    this.currentFeature = null;
    this.badgeEl = document.getElementById("aoi-area-display");
    this.unitSelectEl = document.getElementById("aoi-unit-select");
    this.unit = this.unitSelectEl?.value || "ha";

    this.unitSelectEl?.addEventListener("change", () => {
      this.unit = this.unitSelectEl.value || "ha";
      this.updateBadge();
    });
  }

  setAOI(geojsonFeature) {
    this.currentFeature = geojsonFeature;
    this.updateBadge();
  }

  clearAOI() {
    this.currentFeature = null;
    this.updateBadge();
  }

  getAOIGeometry() {
    return this.currentFeature ? this.currentFeature.geometry : null;
  }

  updateBadge() {
    if (!this.badgeEl) return;
    if (!this.currentFeature || !this.currentFeature.geometry) {
      this.badgeEl.classList.add("hidden");
      this.unitSelectEl?.classList.add("hidden");
      this.badgeEl.textContent = "AOI: --";
      return;
    }

    const geom = this.currentFeature.geometry;
    this.badgeEl.classList.remove("hidden");

    if (geom.type === "Polygon" && geom.coordinates?.[0]) {
      this.unitSelectEl?.classList.remove("hidden");
      const sqm = computePolygonAreaSqM(geom.coordinates[0]);
      this.badgeEl.textContent = `AOI: ${formatArea(sqm, this.unit)}`;
    } else {
      this.unitSelectEl?.classList.add("hidden");
      this.badgeEl.textContent = `AOI: ${geom.type}`;
    }
  }
}
