/**
 * Cascading State, District, Block, and Village filter powered exclusively by AATRRI_Village.geojson.
 */

const VILLAGE_GEOJSON_URL = "data/AATRRI_Village.geojson";
const VILLAGE_LAYER_ID = "aatrri_villages";

export class LocationFilter {
  constructor({ layerManager }) {
    this.layerManager = layerManager;
    this.features = [];

    this.stateEl = document.getElementById("filter-state");
    this.districtEl = document.getElementById("filter-district");
    this.blockEl = document.getElementById("filter-block");
    this.villageEl = document.getElementById("filter-village");
    this.resetEl = document.getElementById("btn-reset-filters");
    this.summaryEl = document.getElementById("filter-summary");

    this._bindEvents();
  }

  _bindEvents() {
    this.stateEl?.addEventListener("change", () => {
      this._populateDistricts();
      this._populateBlocks();
      this._populateVillages();
      this._apply();
    });

    this.districtEl?.addEventListener("change", () => {
      this._populateBlocks();
      this._populateVillages();
      this._apply();
    });

    this.blockEl?.addEventListener("change", () => {
      this._populateVillages();
      this._apply();
    });

    this.villageEl?.addEventListener("change", () => {
      this._apply();
    });

    this.resetEl?.addEventListener("click", () => {
      this.reset();
    });
  }

  async init(geojson = null) {
    try {
      let data = geojson || this.layerManager?.getLayerData(VILLAGE_LAYER_ID);
      if (!data) {
        const res = await fetch(VILLAGE_GEOJSON_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        data = await res.json();
      }

      this.features = (data.features || []).filter((f) => f && f.properties);
      this._populateStates();
      this._populateDistricts();
      this._populateBlocks();
      this._populateVillages();
      this._updateSummary(this.features.length);
    } catch (err) {
      if (this.summaryEl) {
        this.summaryEl.textContent = `Could not load village filter: ${err.message}`;
      }
    }
  }

  _getUniqueSorted(features, prop) {
    const set = new Set();
    for (const f of features) {
      const val = f.properties?.[prop];
      if (val !== null && val !== undefined && String(val).trim() !== "") {
        set.add(String(val).trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  _setSelectOptions(selectEl, values, placeholder) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.innerHTML = `<option value="">${placeholder}</option>`;
    for (const v of values) {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      selectEl.appendChild(opt);
    }
    if (prev && values.includes(prev)) {
      selectEl.value = prev;
    } else {
      selectEl.value = "";
    }
  }

  _getFilteredFeatures({ includeDistrict = true, includeBlock = true, includeVillage = true } = {}) {
    const state = this.stateEl?.value || "";
    const district = includeDistrict ? this.districtEl?.value || "" : "";
    const block = includeBlock ? this.blockEl?.value || "" : "";
    const village = includeVillage ? this.villageEl?.value || "" : "";

    return this.features.filter((f) => {
      const p = f.properties;
      if (state && (p.state_name || "") !== state) return false;
      if (district && (p.district || "") !== district) return false;
      if (block && (p.block || "") !== block) return false;
      if (village && (p.village || "") !== village) return false;
      return true;
    });
  }

  _populateStates() {
    const states = this._getUniqueSorted(this.features, "state_name");
    this._setSelectOptions(this.stateEl, states, "All States");
  }

  _populateDistricts() {
    const subset = this._getFilteredFeatures({
      includeDistrict: false,
      includeBlock: false,
      includeVillage: false,
    });
    const districts = this._getUniqueSorted(subset, "district");
    this._setSelectOptions(this.districtEl, districts, "All Districts");
  }

  _populateBlocks() {
    const subset = this._getFilteredFeatures({
      includeDistrict: true,
      includeBlock: false,
      includeVillage: false,
    });
    const blocks = this._getUniqueSorted(subset, "block");
    this._setSelectOptions(this.blockEl, blocks, "All Blocks");
  }

  _populateVillages() {
    const subset = this._getFilteredFeatures({
      includeDistrict: true,
      includeBlock: true,
      includeVillage: false,
    });
    // Strictly use the `village` column from AATRRI_Village.geojson
    const villages = this._getUniqueSorted(subset, "village");
    this._setSelectOptions(this.villageEl, villages, "All Villages");
  }

  _apply() {
    const state = this.stateEl?.value || "";
    const district = this.districtEl?.value || "";
    const block = this.blockEl?.value || "";
    const village = this.villageEl?.value || "";

    const conditions = [];
    if (state) conditions.push(["==", ["get", "state_name"], state]);
    if (district) conditions.push(["==", ["get", "district"], district]);
    if (block) conditions.push(["==", ["get", "block"], block]);
    if (village) conditions.push(["==", ["get", "village"], village]);

    const filterExpr = conditions.length > 0 ? ["all", ...conditions] : null;
    this.layerManager?.setFilterActive(conditions.length > 0);
    this.layerManager?.applyFilter(VILLAGE_LAYER_ID, filterExpr);

    const matching = this._getFilteredFeatures();
    this._updateSummary(matching.length);

    if (matching.length > 0) {
      this.layerManager?.fitToFeatures(matching, {
        maxZoom: village ? 14 : block ? 12 : 10,
      });
    }
  }

  _updateSummary(count) {
    if (!this.summaryEl) return;
    const total = this.features.length;
    this.summaryEl.textContent = `Showing ${count} of ${total} villages`;
  }

  reset() {
    if (this.stateEl) this.stateEl.value = "";
    if (this.districtEl) this.districtEl.value = "";
    if (this.blockEl) this.blockEl.value = "";
    if (this.villageEl) this.villageEl.value = "";
    this._populateDistricts();
    this._populateBlocks();
    this._populateVillages();
    this._apply();
  }
}
