/**
 * Asset catalogue tree rendering, category expand/collapse, search, and reload.
 */

import { fetchLayers, reloadCatalogue } from "./api.js?v=12";
import { showToast } from "./notifications.js";

export class LayerCatalog {
  constructor({ onLayerToggle, onLayerSelect }) {
    this.container = document.getElementById("layer-catalog-container");
    this.sidebarSearch = document.getElementById("sidebar-search-input");
    this.globalSearch = document.getElementById("global-search-input");
    this.reloadBtn = document.getElementById("btn-reload-catalog");

    this.onLayerToggle = onLayerToggle || (() => {});
    this.onLayerSelect = onLayerSelect || (() => {});

    this.catalogue = { layers: [], categories: [], validation_issues: [] };
    this.activeLayerIds = new Set();
    this.collapsedCategories = new Set();

    this._bindEvents();
  }

  _bindEvents() {
    const handleSearch = (value) => {
      if (this.sidebarSearch && this.sidebarSearch.value !== value) {
        this.sidebarSearch.value = value;
      }
      if (this.globalSearch && this.globalSearch.value !== value) {
        this.globalSearch.value = value;
      }
      this.render(value);
    };

    this.sidebarSearch?.addEventListener("input", (e) => handleSearch(e.target.value));
    this.globalSearch?.addEventListener("input", (e) => handleSearch(e.target.value));

    this.reloadBtn?.addEventListener("click", async () => {
      try {
        this.catalogue = await reloadCatalogue();
        this.render(this.sidebarSearch?.value || "");
        showToast(`Catalogue reloaded (${this.catalogue.total} layers).`, "success");
      } catch (err) {
        showToast(`Reload failed: ${err.message}`, "error");
      }
    });
  }

  async load() {
    try {
      this.catalogue = await fetchLayers();
      for (const layer of this.catalogue.layers) {
        if (layer.default_visible) {
          this.activeLayerIds.add(layer.id);
        }
      }
      if (this.catalogue.validation_issues?.length) {
        showToast(
          `${this.catalogue.validation_issues.length} asset config issue(s) found. Check logs.`,
          "info",
          5000
        );
      }
      this.render();
      for (const layer of this.catalogue.layers) {
        if (layer.default_visible) {
          this.onLayerToggle(layer, true);
        }
      }
      return this.catalogue;
    } catch (err) {
      if (this.container) {
        this.container.innerHTML = `<div class="empty-state"><p>Failed to load catalogue: ${err.message}</p></div>`;
      }
      throw err;
    }
  }

  render(searchQuery = "") {
    if (!this.container) return;

    const q = searchQuery.trim().toLowerCase();
    const layers = (this.catalogue.layers || []).filter((layer) => {
      if (!q) return true;
      return (
        layer.name.toLowerCase().includes(q) ||
        layer.id.toLowerCase().includes(q) ||
        (layer.description || "").toLowerCase().includes(q) ||
        layer.category.toLowerCase().includes(q)
      );
    });

    if (layers.length === 0) {
      this.container.innerHTML = `<div class="empty-state"><p>No matching layers found.</p></div>`;
      return;
    }

    const categoriesMap = new Map();
    for (const cat of this.catalogue.categories || []) {
      categoriesMap.set(cat.id, cat.name);
    }

    const grouped = new Map();
    for (const layer of layers) {
      if (!grouped.has(layer.category)) {
        grouped.set(layer.category, []);
      }
      grouped.get(layer.category).push(layer);
    }

    this.container.innerHTML = "";
    for (const [catId, catLayers] of grouped.entries()) {
      const groupEl = document.createElement("div");
      groupEl.className = "category-group";

      const isCollapsed = this.collapsedCategories.has(catId) && !q;
      const headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.className = "category-header";
      headerBtn.setAttribute("aria-expanded", String(!isCollapsed));
      headerBtn.innerHTML = `
        <span>${categoriesMap.get(catId) || catId} (${catLayers.length})</span>
        <span>${isCollapsed ? "+" : "−"}</span>
      `;
      headerBtn.addEventListener("click", () => {
        if (this.collapsedCategories.has(catId)) {
          this.collapsedCategories.delete(catId);
        } else {
          this.collapsedCategories.add(catId);
        }
        this.render(searchQuery);
      });

      const listEl = document.createElement("div");
      listEl.className = `category-layers${isCollapsed ? " hidden" : ""}`;

      for (const layer of catLayers) {
        const itemEl = document.createElement("div");
        itemEl.className = "layer-item";

        const labelEl = document.createElement("label");
        labelEl.className = "layer-item__label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = this.activeLayerIds.has(layer.id);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            this.activeLayerIds.add(layer.id);
          } else {
            this.activeLayerIds.delete(layer.id);
          }
          this.onLayerToggle(layer, checkbox.checked);
        });

        const nameSpan = document.createElement("span");
        nameSpan.className = "layer-item__name";
        nameSpan.textContent = layer.name;
        nameSpan.title = layer.description || layer.name;

        labelEl.appendChild(checkbox);
        labelEl.appendChild(nameSpan);

        const badge = document.createElement("span");
        badge.className = "layer-badge";
        badge.textContent = layer.type;

        itemEl.appendChild(labelEl);
        itemEl.appendChild(badge);
        itemEl.addEventListener("click", (e) => {
          if (e.target !== checkbox) {
            this.onLayerSelect(layer);
          }
        });

        listEl.appendChild(itemEl);
      }

      groupEl.appendChild(headerBtn);
      groupEl.appendChild(listEl);
      this.container.appendChild(groupEl);
    }
  }
}

