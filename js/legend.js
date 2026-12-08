/**
 * Legend panel renderer for active raster and vector layers.
 */

export function renderLegends(activeLayers) {
  const container = document.getElementById("legend-container");
  if (!container) return;

  const layersWithLegend = activeLayers.filter(
    (l) => l.legend && Array.isArray(l.legend.items) && l.legend.items.length > 0
  );

  if (layersWithLegend.length === 0) {
    container.innerHTML = `<p class="muted-text">No active layer legends.</p>`;
    return;
  }

  container.innerHTML = "";
  for (const layer of layersWithLegend) {
    const group = document.createElement("div");
    group.className = "legend-group";

    const title = document.createElement("h4");
    title.className = "legend-group__title";
    title.textContent = layer.name;
    group.appendChild(title);

    const list = document.createElement("ul");
    list.className = "legend-list";

    for (const item of layer.legend.items) {
      const li = document.createElement("li");
      li.className = "legend-item";

      const swatch = document.createElement("span");
      swatch.className = "legend-swatch";
      swatch.style.backgroundColor = item.color;
      if (item.stroke) {
        swatch.style.borderColor = item.stroke;
        swatch.style.borderWidth = "2px";
      }

      const label = document.createElement("span");
      label.textContent = item.label;

      li.appendChild(swatch);
      li.appendChild(label);
      list.appendChild(li);
    }

    group.appendChild(list);
    container.appendChild(group);
  }
}

