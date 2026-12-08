/**
 * Export task drawer & smart polling (polls only while tasks are active).
 */

import { cancelTask, fetchTasks, getApiBaseUrl } from "./api.js";
import { showToast } from "./notifications.js";

export class TaskManager {
  constructor() {
    this.drawerEl = document.getElementById("task-drawer");
    this.listEl = document.getElementById("task-list");
    this.pollTimer = null;
  }

  openDrawer() {
    this.drawerEl?.classList.remove("hidden");
  }

  async refresh() {
    if (!this.listEl) return;
    try {
      const tasks = await fetchTasks();
      this.render(tasks);

      const hasActive = tasks.some(
        (t) => t.status === "queued" || t.status === "running"
      );
      if (hasActive && !this.pollTimer) {
        this.pollTimer = window.setInterval(() => this.refresh(), 2500);
      } else if (!hasActive && this.pollTimer) {
        window.clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    } catch {
      // ignore transient errors
    }
  }

  render(tasks) {
    if (!this.listEl) return;
    if (!tasks || tasks.length === 0) {
      this.listEl.innerHTML = `<p class="muted-text">No export tasks submitted yet.</p>`;
      return;
    }

    const apiBase = getApiBaseUrl().replace(/\/api$/, "");
    this.listEl.innerHTML = "";
    for (const task of tasks) {
      const row = document.createElement("div");
      row.className = "task-item";

      const info = document.createElement("div");
      info.innerHTML = `
        <strong>${task.export_type.toUpperCase()} (${task.format.toUpperCase()})</strong>
        <div class="muted-text">${task.layer_id} • Status: <strong>${task.status}</strong></div>
        ${task.error ? `<div style="color:#c62828;font-size:12px;">${task.error}</div>` : ""}
      `;

      const actions = document.createElement("div");
      if (task.status === "completed" && task.download_url) {
        const link = document.createElement("a");
        link.href = `${apiBase}${task.download_url}`;
        link.download = task.filename || "";
        link.textContent = "Download";
        link.className = "btn-primary";
        link.style.padding = "4px 10px";
        link.style.textDecoration = "none";
        actions.appendChild(link);
      } else if (task.status === "queued" || task.status === "running") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Cancel";
        btn.className = "icon-btn icon-btn--sm";
        btn.addEventListener("click", async () => {
          try {
            await cancelTask(task.task_id);
            showToast(`Task ${task.task_id} cancelled.`, "info");
            this.refresh();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
        actions.appendChild(btn);
      }

      row.appendChild(info);
      row.appendChild(actions);
      this.listEl.appendChild(row);
    }
  }
}

