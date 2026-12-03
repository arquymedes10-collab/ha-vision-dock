import {
  SHARED_STYLES,
  escapeHtml,
  executeButtonAction,
  executePtz,
  getEntityAccent,
  isEntityActive,
  renderIcon,
  suggestButtonFromEntity,
} from "./vision-dock-shared.js";

const PANEL_STYLES = `
  ${SHARED_STYLES}

  :host {
    display: block;
    min-height: 100vh;
    background:
      radial-gradient(circle at 12% 8%, rgba(56, 189, 248, 0.14) 0%, transparent 42%),
      radial-gradient(circle at 88% 15%, rgba(99, 102, 241, 0.14) 0%, transparent 40%),
      radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.08) 0%, transparent 45%),
      #060911;
    color: var(--vd-text);
  }

  .vd-shell {
    max-width: 1720px;
    margin: 0 auto;
    padding: 18px 22px 48px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  /* Glass Header */
  .vd-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 14px 18px;
    border-radius: 22px;
    background: rgba(15, 23, 42, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.10);
    backdrop-filter: blur(22px) saturate(160%);
    -webkit-backdrop-filter: blur(22px) saturate(160%);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }

  .vd-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .vd-logo {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(99, 102, 241, 0.25));
    border: 1px solid rgba(56, 189, 248, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #7dd3fc;
    box-shadow: 0 0 24px rgba(56, 189, 248, 0.2);
  }

  .vd-title-block h1 {
    margin: 0;
    font-size: 19px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f8fafc;
  }

  .vd-stats {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    color: var(--vd-text-muted);
    margin-top: 2px;
  }

  .vd-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .vd-search {
    background: rgba(8, 12, 22, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.11);
    color: var(--vd-text);
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 13px;
    width: 190px;
    outline: none;
    transition: var(--vd-transition);
  }

  .vd-search:focus {
    border-color: var(--vd-accent);
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.16);
  }

  .vd-select {
    background: rgba(8, 12, 22, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.11);
    color: var(--vd-text);
    border-radius: 12px;
    padding: 8px 10px;
    font-size: 13px;
    outline: none;
    cursor: pointer;
  }

  .vd-btn {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.06);
    color: var(--vd-text);
    border-radius: 12px;
    padding: 8px 14px;
    font-size: 13px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;
    transition: var(--vd-transition);
  }

  .vd-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.22);
  }

  .vd-btn.primary {
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.28), rgba(59, 130, 246, 0.28));
    border-color: rgba(56, 189, 248, 0.5);
    color: #e0f2fe;
  }

  .vd-btn.primary:hover {
    background: linear-gradient(135deg, rgba(56, 189, 248, 0.42), rgba(59, 130, 246, 0.42));
  }

  .vd-btn.active {
    background: rgba(52, 211, 153, 0.22);
    border-color: rgba(52, 211, 153, 0.55);
    color: #a7f3d0;
  }

  .vd-btn.danger {
    background: rgba(248, 113, 113, 0.16);
    border-color: rgba(248, 113, 113, 0.4);
    color: #fecaca;
  }

  /* Filter Pills */
  .vd-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .vd-pill {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.10);
    background: rgba(15, 23, 42, 0.55);
    color: var(--vd-text-muted);
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: var(--vd-transition);
  }

  .vd-pill:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.22);
  }

  .vd-pill.active {
    background: rgba(56, 189, 248, 0.20);
    border-color: rgba(56, 189, 248, 0.55);
    color: #e0f2fe;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.16);
  }

  /* Camera Grid */
  .vd-grid {
    display: grid;
    grid-template-columns: repeat(var(--vd-cols, 3), minmax(0, 1fr));
    grid-auto-flow: dense;
    gap: 18px;
    align-items: stretch;
  }

  .vd-grid-item {
    min-width: 0;
    transition: transform 0.24s ease;
  }

  .vd-grid-item.size-2x1 {
    grid-column: span 2;
  }

  .vd-grid-item.size-2x2 {
    grid-column: span 2;
    grid-row: span 2;
  }

  @media (max-width: 1180px) {
    .vd-grid {
      grid-template-columns: repeat(min(var(--vd-cols, 2), 2), minmax(0, 1fr));
    }
  }

  @media (max-width: 720px) {
    .vd-shell {
      padding: 12px 12px 36px;
    }
    .vd-grid {
      grid-template-columns: 1fr;
    }
    .vd-grid-item.size-2x1,
    .vd-grid-item.size-2x2 {
      grid-column: span 1;
      grid-row: span 1;
    }
    .vd-search {
      width: 100%;
    }
  }

  /* Empty State */
  .vd-empty {
    padding: 56px 24px;
    text-align: center;
    border-radius: 22px;
    background: rgba(15, 23, 42, 0.52);
    border: 1px dashed rgba(255, 255, 255, 0.16);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .vd-empty h2 {
    margin: 0;
    font-size: 18px;
  }

  .vd-empty p {
    margin: 0;
    max-width: 460px;
    color: var(--vd-text-muted);
    font-size: 14px;
    line-height: 1.5;
  }

  /* Modals (Editor & Fullscreen) */
  .vd-backdrop {
    position: fixed;
    inset: 0;
    z-index: 900;
    background: rgba(3, 6, 14, 0.78);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
  }

  .vd-modal {
    width: 100%;
    max-width: 760px;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    border-radius: 24px;
    background: linear-gradient(170deg, rgba(22, 31, 51, 0.96) 0%, rgba(11, 16, 29, 0.98) 100%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }

  .vd-modal.fullscreen {
    max-width: 1120px;
  }

  .vd-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  }

  .vd-modal-header h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
  }

  .vd-modal-body {
    padding: 18px 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .vd-modal-footer {
    padding: 14px 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.09);
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  .vd-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 12px;
  }

  .vd-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .vd-field label {
    font-size: 12px;
    font-weight: 600;
    color: var(--vd-text-muted);
  }

  .vd-field input,
  .vd-field select {
    background: rgba(7, 11, 20, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.13);
    color: var(--vd-text);
    border-radius: 10px;
    padding: 9px 11px;
    font-size: 13px;
    outline: none;
  }

  .vd-field input:focus,
  .vd-field select:focus {
    border-color: var(--vd-accent);
  }

  .vd-section {
    padding: 14px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .vd-section-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 14px;
    font-weight: 700;
  }

  .vd-btn-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .vd-btn-editor-row {
    display: grid;
    grid-template-columns: 1fr 0.9fr 0.95fr 1.15fr 0.75fr auto;
    gap: 8px;
    align-items: center;
    padding: 8px;
    border-radius: 12px;
    background: rgba(8, 12, 22, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  @media (max-width: 680px) {
    .vd-btn-editor-row {
      grid-template-columns: 1fr;
    }
  }

  .vd-btn-editor-row input,
  .vd-btn-editor-row select {
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--vd-text);
    border-radius: 8px;
    padding: 7px 9px;
    font-size: 12px;
    min-width: 0;
  }

  .vd-quick-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .vd-chip {
    appearance: none;
    border: 1px solid rgba(56, 189, 248, 0.30);
    background: rgba(56, 189, 248, 0.10);
    color: #bae6fd;
    border-radius: 999px;
    padding: 5px 11px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }

  .vd-chip:hover {
    background: rgba(56, 189, 248, 0.22);
  }

  .vd-fs-video {
    width: 100%;
    aspect-ratio: 16 / 9;
    max-height: 62vh;
    border-radius: 16px;
    overflow: hidden;
    background: #04070d;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .vd-fs-video ha-camera-stream,
  .vd-fs-video img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .vd-toast {
    position: fixed;
    bottom: 22px;
    left: 50%;
    transform: translateX(-50%) translateY(16px);
    z-index: 1000;
    padding: 10px 18px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.92);
    border: 1px solid rgba(56, 189, 248, 0.45);
    color: #f8fafc;
    font-size: 13px;
    font-weight: 600;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
    opacity: 0;
    pointer-events: none;
    transition: all 0.22s ease;
  }

  .vd-toast.visible {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

export class VisionDockPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._narrow = false;
    this._panel = null;
    this._config = null;
    this._loading = true;
    this._editMode = false;
    this._activeGroup = "Todas";
    this._search = "";
    this._editingCameraIndex = null;
    this._editingDraft = null;
    this._fullscreenCamera = null;
    this._toastTimer = null;
    this._unsubEvent = null;
    this._tiles = new Map();
  }

  set hass(value) {
    const firstSet = !this._hass;
    this._hass = value;
    if (firstSet) {
      this._loadConfig();
    } else {
      this._updateTilesHass();
    }
  }

  set narrow(value) {
    this._narrow = Boolean(value);
    const menuWrap = this.shadowRoot?.getElementById("ha-menu-wrap");
    if (menuWrap) menuWrap.style.display = this._narrow ? "inline-flex" : "none";
  }

  set panel(value) {
    this._panel = value;
  }

  disconnectedCallback() {
    if (typeof this._unsubEvent === "function") {
      this._unsubEvent();
      this._unsubEvent = null;
    }
  }

  async _loadConfig() {
    this._loading = true;
    this._renderSkeleton();

    try {
      if (this._hass?.callWS) {
        const res = await this._hass.callWS({ type: "vision_dock/get_config" });
        this._config = res.config;

        if (!this._unsubEvent && this._hass.connection?.subscribeEvents) {
          this._unsubEvent = await this._hass.connection.subscribeEvents((ev) => {
            if (ev?.data?.config) {
              this._config = ev.data.config;
              this._renderAll();
            }
          }, "vision_dock_config_updated");
        }
      } else if (window.__VISION_DOCK_DEMO_CONFIG__) {
        this._config = structuredClone(window.__VISION_DOCK_DEMO_CONFIG__);
      } else {
        this._config = {
          title: "Central de Câmeras",
          columns: 3,
          cameras: [],
        };
      }
    } catch (err) {
      console.error("Vision Dock load failed:", err);
      this._config = { title: "Central de Câmeras", columns: 3, cameras: [] };
    }

    this._loading = false;
    this._renderAll();
  }

  async _saveConfig() {
    if (!this._config) return;
    try {
      if (this._hass?.callWS) {
        const res = await this._hass.callWS({
          type: "vision_dock/save_config",
          config: this._config,
        });
        this._config = res.config;
      }
      this._showToast("Organização salva!");
    } catch (err) {
      console.error("Failed to save Vision Dock config:", err);
      this._showToast("Erro ao salvar configuração");
    }
  }

  _showToast(message) {
    const toast = this.shadowRoot?.getElementById("vd-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2400);
  }

  _updateTilesHass() {
    this._tiles.forEach((tile) => {
      tile.hass = this._hass;
    });
    this._updateStatsText();
  }

  _getStats() {
    const cams = this._config?.cameras || [];
    let online = 0;
    let recording = 0;
    for (const cam of cams) {
      const st = String(this._hass?.states?.[cam.entity_id]?.state || "idle").toLowerCase();
      if (st !== "unavailable" && st !== "unknown") online += 1;
      if (st === "recording") recording += 1;
    }
    return { total: cams.length, online, recording };
  }

  _updateStatsText() {
    const el = this.shadowRoot?.getElementById("vd-stats-text");
    if (!el || !this._config) return;
    const { total, online, recording } = this._getStats();
    const recText = recording > 0 ? ` • ${recording} gravando` : "";
    el.textContent = `${total} câmera${total === 1 ? "" : "s"} • ${online} online${recText}`;
  }

  _renderSkeleton() {
    this.shadowRoot.innerHTML = `
      <style>${PANEL_STYLES}</style>
      <div class="vd-shell">
        <div class="vd-empty">
          ${renderIcon("mdi:cctv", 38)}
          <h2>Carregando Vision Dock…</h2>
        </div>
      </div>
    `;
  }

  _renderAll() {
    if (!this._config) return;
    const cams = this._config.cameras || [];
    const groups = ["Todas", "Favoritas"];
    for (const c of cams) {
      if (c.group && c.group !== "Todas" && !groups.includes(c.group)) {
        groups.push(c.group);
      }
    }
    if (!groups.includes(this._activeGroup)) this._activeGroup = "Todas";

    const filtered = cams
      .map((cam, idx) => ({ cam, idx }))
      .filter(({ cam }) => {
        if (this._activeGroup === "Favoritas" && !cam.favorite) return false;
        if (
          this._activeGroup !== "Todas" &&
          this._activeGroup !== "Favoritas" &&
          cam.group !== this._activeGroup
        ) {
          return false;
        }
        if (this._search.trim()) {
          const q = this._search.trim().toLowerCase();
          const name = (cam.name || "").toLowerCase();
          const ent = (cam.entity_id || "").toLowerCase();
          const grp = (cam.group || "").toLowerCase();
          return name.includes(q) || ent.includes(q) || grp.includes(q);
        }
        return true;
      });

    this.shadowRoot.innerHTML = `
      <style>${PANEL_STYLES}</style>
      <div class="vd-shell">
        <header class="vd-header">
          <div class="vd-brand">
            <span id="ha-menu-wrap" style="display:${this._narrow ? "inline-flex" : "none"};">
              <ha-menu-button></ha-menu-button>
            </span>
            <div class="vd-logo">${renderIcon("mdi:cctv", 24)}</div>
            <div class="vd-title-block">
              <h1>${escapeHtml(this._config.title || "Central de Câmeras")}</h1>
              <div class="vd-stats" id="vd-stats-text"></div>
            </div>
          </div>

          <div class="vd-toolbar">
            <input
              type="search"
              class="vd-search"
              id="vd-search-input"
              placeholder="Buscar câmera..."
              value="${escapeHtml(this._search)}"
            />

            <select class="vd-select" id="vd-cols-select" title="Colunas no grid">
              ${[1, 2, 3, 4, 5]
                .map(
                  (n) =>
                    `<option value="${n}" ${
                      Number(this._config.columns) === n ? "selected" : ""
                    }>${n} col${n > 1 ? "s" : ""}</option>`
                )
                .join("")}
            </select>

            <button class="vd-btn ${this._editMode ? "active" : ""}" id="vd-toggle-edit">
              ${renderIcon(this._editMode ? "mdi:check" : "mdi:pencil", 16)}
              <span>${this._editMode ? "Concluir" : "Organizar"}</span>
            </button>

            <button class="vd-btn primary" id="vd-add-cam">
              ${renderIcon("mdi:plus", 17)}
              <span>Câmera</span>
            </button>
          </div>
        </header>

        <div class="vd-filters">
          ${groups
            .map(
              (grp) => `
              <button class="vd-pill ${this._activeGroup === grp ? "active" : ""}" data-group="${escapeHtml(
                grp
              )}">
                ${escapeHtml(grp)}
              </button>
            `
            )
            .join("")}
        </div>

        <main class="vd-grid" id="vd-grid" style="--vd-cols:${Number(this._config.columns) || 3};"></main>
      </div>

      <div id="vd-modal-root"></div>
      <div class="vd-toast" id="vd-toast"></div>
    `;

    // Sync menu button hass
    const menuBtn = this.shadowRoot.querySelector("ha-menu-button");
    if (menuBtn) {
      menuBtn.hass = this._hass;
      menuBtn.narrow = this._narrow;
    }

    this._updateStatsText();
    this._bindHeaderEvents();
    this._renderGrid(filtered);
    this._renderModal();
  }

  _bindHeaderEvents() {
    this.shadowRoot.getElementById("vd-search-input")?.addEventListener("input", (e) => {
      this._search = e.target.value;
      this._renderAll();
      // Keep focus in search input
      const input = this.shadowRoot.getElementById("vd-search-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });

    this.shadowRoot.getElementById("vd-cols-select")?.addEventListener("change", (e) => {
      this._config.columns = Number(e.target.value);
      this._saveConfig();
      this._renderAll();
    });

    this.shadowRoot.getElementById("vd-toggle-edit")?.addEventListener("click", () => {
      this._editMode = !this._editMode;
      this._renderAll();
    });

    this.shadowRoot.getElementById("vd-add-cam")?.addEventListener("click", () => {
      this._openCameraEditor(-1);
    });

    this.shadowRoot.querySelectorAll("[data-group]").forEach((pill) => {
      pill.addEventListener("click", () => {
        this._activeGroup = pill.getAttribute("data-group");
        this._renderAll();
      });
    });
  }

  _renderGrid(filtered) {
    const grid = this.shadowRoot.getElementById("vd-grid");
    if (!grid) return;

    this._tiles.clear();

    if (filtered.length === 0) {
      grid.style.display = "block";
      grid.innerHTML = `
        <div class="vd-empty">
          ${renderIcon("mdi:cctv", 44)}
          <h2>Nenhuma câmera exibida</h2>
          <p>Adicione suas câmeras do Home Assistant, organize o tamanho e posição e coloque os botões de controle logo abaixo de cada imagem.</p>
          <button class="vd-btn primary" id="empty-add-cam">
            ${renderIcon("mdi:plus", 17)} Adicionar primeira câmera
          </button>
        </div>
      `;
      grid.querySelector("#empty-add-cam")?.addEventListener("click", () => {
        this._openCameraEditor(-1);
      });
      return;
    }

    grid.style.display = "grid";
    grid.innerHTML = "";

    const total = this._config.cameras.length;
    for (const { cam, idx } of filtered) {
      const wrapper = document.createElement("div");
      wrapper.className = `vd-grid-item size-${cam.size || "1x1"}`;

      const tile = document.createElement("vision-dock-camera-tile");
      tile.hass = this._hass;
      tile.camera = cam;
      tile.editMode = this._editMode;
      tile.positionInfo = { index: idx, total };

      tile.addEventListener("tile-move", (e) => {
        const targetIdx = idx + e.detail.direction;
        if (targetIdx < 0 || targetIdx >= total) return;
        const list = this._config.cameras;
        const [moved] = list.splice(idx, 1);
        list.splice(targetIdx, 0, moved);
        this._saveConfig();
        this._renderAll();
      });

      tile.addEventListener("tile-drop", (e) => {
        const { fromIndex, toIndex } = e.detail;
        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
        const list = this._config.cameras;
        const [moved] = list.splice(fromIndex, 1);
        list.splice(toIndex, 0, moved);
        this._saveConfig();
        this._renderAll();
      });

      tile.addEventListener("tile-resize", () => {
        const order = ["1x1", "2x1", "2x2"];
        const current = cam.size || "1x1";
        cam.size = order[(order.indexOf(current) + 1) % order.length];
        this._saveConfig();
        this._renderAll();
      });

      tile.addEventListener("tile-edit", () => {
        this._openCameraEditor(idx);
      });

      tile.addEventListener("tile-delete", () => {
        if (window.confirm(`Remover "${cam.name || cam.entity_id}" do painel?`)) {
          this._config.cameras.splice(idx, 1);
          this._saveConfig();
          this._renderAll();
        }
      });

      tile.addEventListener("tile-fullscreen", () => {
        this._fullscreenCamera = cam;
        this._renderModal();
      });

      tile.addEventListener("tile-more-info", (e) => {
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: e.detail.entityId },
            bubbles: true,
            composed: true,
          })
        );
      });

      tile.addEventListener("tile-notify", (e) => {
        this._showToast(e.detail.message);
      });

      this._tiles.set(cam.id || idx, tile);
      wrapper.appendChild(tile);
      grid.appendChild(wrapper);
    }
  }

  _getAllEntities(domainPrefix = null) {
    const states = this._hass?.states || {};
    return Object.keys(states)
      .filter((id) => !domainPrefix || id.startsWith(`${domainPrefix}.`))
      .sort((a, b) => a.localeCompare(b));
  }

  _openCameraEditor(index) {
    this._editingCameraIndex = index;
    if (index === -1) {
      const availableCameras = this._getAllEntities("camera");
      const used = new Set((this._config.cameras || []).map((c) => c.entity_id));
      const firstUnused = availableCameras.find((c) => !used.has(c)) || availableCameras[0] || "";
      const friendly = this._hass?.states?.[firstUnused]?.attributes?.friendly_name || "";
      this._editingDraft = {
        id: `cam_${Date.now()}`,
        entity_id: firstUnused,
        name: friendly,
        group: this._activeGroup !== "Todas" && this._activeGroup !== "Favoritas" ? this._activeGroup : "Geral",
        size: "1x1",
        stream_mode: "live",
        aspect_ratio: "16:9",
        refresh_interval: 3,
        muted: true,
        favorite: false,
        show_status_badge: true,
        show_quick_snapshot: true,
        show_quick_fullscreen: true,
        ptz: {
          enabled: false,
          mode: "onvif",
          show_inline: false,
          onvif_speed: 0.5,
          onvif_distance: 0.3,
          entities: {
            up: "",
            down: "",
            left: "",
            right: "",
            zoom_in: "",
            zoom_out: "",
            home: "",
          },
        },
        buttons: [
          { id: `b_${Date.now()}_1`, label: "Foto", icon: "mdi:camera", action_type: "snapshot" },
          { id: `b_${Date.now()}_2`, label: "Ampliar", icon: "mdi:fullscreen", action_type: "fullscreen" },
        ],
      };
    } else {
      this._editingDraft = structuredClone(this._config.cameras[index]);
    }
    this._renderModal();
  }

  _renderModal() {
    const root = this.shadowRoot?.getElementById("vd-modal-root");
    if (!root) return;

    if (this._fullscreenCamera) {
      this._renderFullscreenModal(root, this._fullscreenCamera);
      return;
    }

    if (this._editingDraft) {
      this._renderCameraEditorModal(root);
      return;
    }

    root.innerHTML = "";
  }

  _renderFullscreenModal(root, cam) {
    const stateObj = this._hass?.states?.[cam.entity_id];
    const title = cam.name || stateObj?.attributes?.friendly_name || cam.entity_id;
    const buttons = cam.buttons || [];

    root.innerHTML = `
      <div class="vd-backdrop" id="fs-backdrop">
        <div class="vd-modal fullscreen">
          <div class="vd-modal-header">
            <h3>${escapeHtml(title)}</h3>
            <button class="vd-icon-pill" id="fs-close">${renderIcon("mdi:close", 18)}</button>
          </div>
          <div class="vd-modal-body">
            <div class="vd-fs-video" id="fs-video-slot"></div>
            <div class="vd-buttons-row" id="fs-buttons">
              ${buttons
                .map((btn, idx) => {
                  const st = btn.entity_id ? this._hass?.states?.[btn.entity_id] : null;
                  const active = isEntityActive(st);
                  const accent = getEntityAccent(btn.entity_id, st, btn.color);
                  return `
                    <button class="vd-ctrl-btn ${active ? `is-active accent-${escapeHtml(accent)}` : ""}" data-fs-btn="${idx}">
                      ${renderIcon(btn.icon, 20)}
                      <span class="vd-ctrl-label">${escapeHtml(btn.label)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              cam.ptz?.enabled
                ? `
              <div class="vd-ptz-dock">
                <div class="vd-ptz-dpad">
                  <div></div>
                  <button class="vd-ptz-btn" data-fs-ptz="up">${renderIcon("mdi:chevron-up", 18)}</button>
                  <div></div>
                  <button class="vd-ptz-btn" data-fs-ptz="left">${renderIcon("mdi:chevron-left", 18)}</button>
                  <button class="vd-ptz-btn" data-fs-ptz="home">${renderIcon("mdi:home", 15)}</button>
                  <button class="vd-ptz-btn" data-fs-ptz="right">${renderIcon("mdi:chevron-right", 18)}</button>
                  <div></div>
                  <button class="vd-ptz-btn" data-fs-ptz="down">${renderIcon("mdi:chevron-down", 18)}</button>
                  <div></div>
                </div>
                <div class="vd-ptz-meta"><strong>Controle PTZ</strong><br>${
                  cam.ptz.mode === "entities" ? "Entidades" : "ONVIF"
                }</div>
                <div class="vd-ptz-zoom">
                  <button class="vd-ptz-btn" data-fs-ptz="zoom_in">${renderIcon("mdi:plus", 17)}</button>
                  <button class="vd-ptz-btn" data-fs-ptz="zoom_out">${renderIcon("mdi:minus", 17)}</button>
                </div>
              </div>
            `
                : ""
            }
          </div>
        </div>
      </div>
    `;

    const videoSlot = root.querySelector("#fs-video-slot");
    if (cam.preview_image) {
      const img = document.createElement("img");
      img.src = cam.preview_image;
      videoSlot.appendChild(img);
    } else if (
      typeof customElements !== "undefined" &&
      customElements.get("ha-camera-stream") &&
      stateObj
    ) {
      const stream = document.createElement("ha-camera-stream");
      stream.hass = this._hass;
      stream.stateObj = stateObj;
      stream.controls = true;
      stream.muted = false;
      videoSlot.appendChild(stream);
    } else if (stateObj?.attributes?.entity_picture) {
      const img = document.createElement("img");
      img.src = `${stateObj.attributes.entity_picture}&_fs=${Date.now()}`;
      videoSlot.appendChild(img);
    }

    const close = () => {
      this._fullscreenCamera = null;
      this._renderModal();
    };
    root.querySelector("#fs-close")?.addEventListener("click", close);
    root.querySelector("#fs-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "fs-backdrop") close();
    });

    root.querySelectorAll("[data-fs-btn]").forEach((el) => {
      el.addEventListener("click", () => {
        const btn = buttons[Number(el.getAttribute("data-fs-btn"))];
        if (!btn) return;
        executeButtonAction(this._hass, cam, btn, {
          onFullscreen: close,
          onNotify: (msg) => this._showToast(msg),
        });
      });
    });

    root.querySelectorAll("[data-fs-ptz]").forEach((el) => {
      el.addEventListener("click", () => {
        executePtz(this._hass, cam, el.getAttribute("data-fs-ptz"), (msg) =>
          this._showToast(msg)
        );
      });
    });
  }

  _renderCameraEditorModal(root) {
    const draft = this._editingDraft;
    const cameraEntities = this._getAllEntities("camera");
    const lightSwitchEntities = [
      ...this._getAllEntities("light"),
      ...this._getAllEntities("switch"),
    ];
    const securityEntities = [
      ...this._getAllEntities("cover"),
      ...this._getAllEntities("lock"),
      ...this._getAllEntities("siren"),
    ];
    const automationEntities = [
      ...this._getAllEntities("script"),
      ...this._getAllEntities("button"),
      ...this._getAllEntities("input_button"),
      ...this._getAllEntities("input_boolean"),
      ...this._getAllEntities("fan"),
    ];
    const controllableEntities = [
      ...lightSwitchEntities,
      ...securityEntities,
      ...automationEntities,
    ];

    const renderEntityOpts = (ids) =>
      ids
        .map((id) => {
          const fn = this._hass?.states?.[id]?.attributes?.friendly_name;
          return `<option value="${escapeHtml(id)}">${escapeHtml(
            fn ? `${fn} (${id})` : id
          )}</option>`;
        })
        .join("");

    const ptzEntities = [
      ...this._getAllEntities("button"),
      ...this._getAllEntities("script"),
      ...this._getAllEntities("input_button"),
      ...this._getAllEntities("switch"),
    ];

    root.innerHTML = `
      <div class="vd-backdrop" id="ed-backdrop">
        <div class="vd-modal">
          <div class="vd-modal-header">
            <h3>${
              this._editingCameraIndex === -1
                ? "Adicionar Câmera"
                : `Configurar: ${escapeHtml(draft.name || draft.entity_id)}`
            }</h3>
            <button class="vd-icon-pill" id="ed-close">${renderIcon("mdi:close", 18)}</button>
          </div>

          <div class="vd-modal-body">
            <div class="vd-section">
              <div class="vd-section-title"><span>Câmera e Exibição</span></div>
              <div class="vd-form-grid">
                <div class="vd-field">
                  <label>Entidade da Câmera</label>
                  ${
                    cameraEntities.length > 0
                      ? `<select id="ed-entity">
                          ${cameraEntities
                            .map((id) => {
                              const fn = this._hass?.states?.[id]?.attributes?.friendly_name;
                              return `<option value="${escapeHtml(id)}" ${
                                draft.entity_id === id ? "selected" : ""
                              }>${escapeHtml(fn ? `${fn} (${id})` : id)}</option>`;
                            })
                            .join("")}
                        </select>`
                      : `<input id="ed-entity" type="text" value="${escapeHtml(
                          draft.entity_id
                        )}" placeholder="camera.entrada" />`
                  }
                </div>

                <div class="vd-field">
                  <label>Nome no Dashboard</label>
                  <input id="ed-name" type="text" value="${escapeHtml(draft.name)}" placeholder="Ex: Garagem" />
                </div>

                <div class="vd-field">
                  <label>Grupo / Cômodo</label>
                  <input id="ed-group" type="text" value="${escapeHtml(draft.group)}" placeholder="Ex: Externas" />
                </div>

                <div class="vd-field">
                  <label>Tamanho no Grid</label>
                  <select id="ed-size">
                    <option value="1x1" ${draft.size === "1x1" ? "selected" : ""}>1×1 (Padrão)</option>
                    <option value="2x1" ${draft.size === "2x1" ? "selected" : ""}>2×1 (Largo)</option>
                    <option value="2x2" ${draft.size === "2x2" ? "selected" : ""}>2×2 (Destaque)</option>
                  </select>
                </div>

                <div class="vd-field">
                  <label>Modo de Vídeo</label>
                  <select id="ed-stream">
                    <option value="live" ${draft.stream_mode === "live" ? "selected" : ""}>Ao Vivo (Auto / WebRTC)</option>
                    <option value="snapshot" ${draft.stream_mode === "snapshot" ? "selected" : ""}>Snapshot (Economia)</option>
                  </select>
                </div>

                <div class="vd-field">
                  <label>Proporção</label>
                  <select id="ed-aspect">
                    <option value="16:9" ${draft.aspect_ratio === "16:9" ? "selected" : ""}>16:9</option>
                    <option value="4:3" ${draft.aspect_ratio === "4:3" ? "selected" : ""}>4:3</option>
                    <option value="auto" ${draft.aspect_ratio === "auto" ? "selected" : ""}>Auto</option>
                  </select>
                </div>
              </div>

              <div class="vd-quick-chips" style="margin-top:4px;">
                <label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
                  <input type="checkbox" id="ed-fav" ${draft.favorite ? "checked" : ""} /> Favorita
                </label>
              </div>
            </div>

            <div class="vd-section">
              <div class="vd-section-title">
                <span>Botões de Controle Abaixo da Câmera</span>
              </div>

              <div class="vd-quick-chips">
                <button class="vd-chip" data-quick-btn="light">+ Luz / Interruptor</button>
                <button class="vd-chip" data-quick-btn="snapshot">+ Foto</button>
                <button class="vd-chip" data-quick-btn="record">+ Gravar</button>
                <button class="vd-chip" data-quick-btn="ptz-toggle">+ Botão PTZ</button>
                <button class="vd-chip" data-quick-btn="fullscreen">+ Ampliar</button>
                <button class="vd-chip" data-quick-btn="more-info">+ Info</button>
                <button class="vd-chip" data-quick-btn="custom">+ Serviço Custom</button>
              </div>

              ${
                controllableEntities.length > 0
                  ? `
                <div class="vd-form-grid" style="align-items:end;">
                  <div class="vd-field">
                    <label>Adicionar Botão de Entidade (Luz, Interruptor, Portão, Sirene…)</label>
                    <select id="ed-add-entity-select">
                      <option value="">Escolha uma entidade…</option>
                      ${
                        lightSwitchEntities.length > 0
                          ? `<optgroup label="Luzes e Interruptores">${renderEntityOpts(
                              lightSwitchEntities
                            )}</optgroup>`
                          : ""
                      }
                      ${
                        securityEntities.length > 0
                          ? `<optgroup label="Portões, Fechaduras e Sirenes">${renderEntityOpts(
                              securityEntities
                            )}</optgroup>`
                          : ""
                      }
                      ${
                        automationEntities.length > 0
                          ? `<optgroup label="Scripts e Outros">${renderEntityOpts(
                              automationEntities
                            )}</optgroup>`
                          : ""
                      }
                    </select>
                  </div>
                  <div>
                    <button class="vd-btn primary" id="ed-add-entity-btn" type="button">
                      ${renderIcon("mdi:plus", 15)} Adicionar Entidade
                    </button>
                  </div>
                </div>
              `
                  : ""
              }

              <datalist id="vd-ctrl-entities-datalist">
                ${controllableEntities.map((id) => `<option value="${escapeHtml(id)}"></option>`).join("")}
              </datalist>

              <div class="vd-btn-list" id="ed-btn-list">
                ${(draft.buttons || [])
                  .map(
                    (btn, bIdx) => `
                  <div class="vd-btn-editor-row" data-bidx="${bIdx}">
                    <input type="text" data-bfield="label" value="${escapeHtml(
                      btn.label
                    )}" placeholder="Rótulo (ex: Luz)" />
                    <input type="text" data-bfield="icon" value="${escapeHtml(
                      btn.icon
                    )}" placeholder="mdi:lightbulb" />
                    <select data-bfield="action_type">
                      <option value="toggle" ${btn.action_type === "toggle" ? "selected" : ""}>Alternar Entidade</option>
                      <option value="call-service" ${btn.action_type === "call-service" ? "selected" : ""}>Chamar Serviço</option>
                      <option value="snapshot" ${btn.action_type === "snapshot" ? "selected" : ""}>Tirar Foto</option>
                      <option value="record" ${btn.action_type === "record" ? "selected" : ""}>Gravar Vídeo</option>
                      <option value="ptz-toggle" ${btn.action_type === "ptz-toggle" ? "selected" : ""}>Abrir PTZ</option>
                      <option value="fullscreen" ${btn.action_type === "fullscreen" ? "selected" : ""}>Tela Cheia</option>
                      <option value="more-info" ${btn.action_type === "more-info" ? "selected" : ""}>Detalhes</option>
                    </select>
                    <input type="text" list="vd-ctrl-entities-datalist" data-bfield="${
                      btn.action_type === "call-service" ? "service" : "entity_id"
                    }" value="${escapeHtml(
                      btn.action_type === "call-service" ? btn.service : btn.entity_id
                    )}" placeholder="${
                      btn.action_type === "call-service" ? "script.abrir_portao" : "switch.luz_cozinha"
                    }" />
                    <select data-bfield="color" title="Cor quando ativo">
                      <option value="auto" ${(btn.color || "auto") === "auto" ? "selected" : ""}>Cor: Auto</option>
                      <option value="amber" ${btn.color === "amber" ? "selected" : ""}>Âmbar (Luz)</option>
                      <option value="emerald" ${btn.color === "emerald" ? "selected" : ""}>Verde</option>
                      <option value="rose" ${btn.color === "rose" ? "selected" : ""}>Vermelho</option>
                      <option value="sky" ${btn.color === "sky" ? "selected" : ""}>Azul</option>
                    </select>
                    <div style="display:flex;gap:4px;">
                      <button class="vd-edit-btn" data-bmove="-1" type="button">▲</button>
                      <button class="vd-edit-btn" data-bmove="1" type="button">▼</button>
                      <button class="vd-edit-btn danger" data-bdel="${bIdx}" type="button">✕</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="vd-section">
              <div class="vd-section-title">
                <span>Controles PTZ (Mover Câmera)</span>
                <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500;cursor:pointer;">
                  <input type="checkbox" id="ed-ptz-enabled" ${
                    draft.ptz?.enabled ? "checked" : ""
                  } /> Ativar PTZ
                </label>
              </div>

              ${
                draft.ptz?.enabled
                  ? `
                <div class="vd-form-grid">
                  <div class="vd-field">
                    <label>Modo PTZ</label>
                    <select id="ed-ptz-mode">
                      <option value="onvif" ${draft.ptz.mode === "onvif" ? "selected" : ""}>ONVIF (Automático)</option>
                      <option value="entities" ${draft.ptz.mode === "entities" ? "selected" : ""}>Entidades (Botões / Scripts)</option>
                    </select>
                  </div>
                  <div class="vd-field" style="justify-content:flex-end;">
                    <label style="display:flex;align-items:center;gap:6px;cursor:pointer;color:#f1f5f9;">
                      <input type="checkbox" id="ed-ptz-inline" ${
                        draft.ptz.show_inline ? "checked" : ""
                      } /> Sempre visível abaixo da câmera
                    </label>
                  </div>
                </div>

                ${
                  draft.ptz.mode === "entities"
                    ? `
                  <div class="vd-form-grid">
                    ${[
                      ["up", "Mover Cima"],
                      ["down", "Mover Baixo"],
                      ["left", "Mover Esquerda"],
                      ["right", "Mover Direita"],
                      ["zoom_in", "Zoom +"],
                      ["zoom_out", "Zoom -"],
                      ["home", "Posição Inicial"],
                    ]
                      .map(
                        ([key, label]) => `
                      <div class="vd-field">
                        <label>${label}</label>
                        <input
                          type="text"
                          list="ptz-entity-datalist"
                          data-ptz-key="${key}"
                          value="${escapeHtml(draft.ptz.entities?.[key] || "")}"
                          placeholder="button.cam_${key}"
                        />
                      </div>
                    `
                      )
                      .join("")}
                    <datalist id="ptz-entity-datalist">
                      ${ptzEntities.map((id) => `<option value="${escapeHtml(id)}"></option>`).join("")}
                    </datalist>
                  </div>
                `
                    : ""
                }
              `
                  : ""
              }
            </div>
          </div>

          <div class="vd-modal-footer">
            <button class="vd-btn" id="ed-cancel" type="button">Cancelar</button>
            <button class="vd-btn primary" id="ed-save" type="button">Salvar Câmera</button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      this._editingDraft = null;
      this._editingCameraIndex = null;
      this._renderModal();
    };

    root.querySelector("#ed-close")?.addEventListener("click", close);
    root.querySelector("#ed-cancel")?.addEventListener("click", close);
    root.querySelector("#ed-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "ed-backdrop") close();
    });

    // Sync top fields
    root.querySelector("#ed-entity")?.addEventListener("change", (e) => {
      draft.entity_id = e.target.value;
      if (!draft.name) {
        draft.name = this._hass?.states?.[draft.entity_id]?.attributes?.friendly_name || "";
        const nameEl = root.querySelector("#ed-name");
        if (nameEl) nameEl.value = draft.name;
      }
    });
    root.querySelector("#ed-name")?.addEventListener("input", (e) => (draft.name = e.target.value));
    root.querySelector("#ed-group")?.addEventListener("input", (e) => (draft.group = e.target.value));
    root.querySelector("#ed-size")?.addEventListener("change", (e) => (draft.size = e.target.value));
    root.querySelector("#ed-stream")?.addEventListener("change", (e) => (draft.stream_mode = e.target.value));
    root.querySelector("#ed-aspect")?.addEventListener("change", (e) => (draft.aspect_ratio = e.target.value));
    root.querySelector("#ed-fav")?.addEventListener("change", (e) => (draft.favorite = e.target.checked));

    // Quick add bottom buttons
    root.querySelectorAll("[data-quick-btn]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const type = chip.getAttribute("data-quick-btn");
        const presets = {
          light: {
            label: "Luz",
            icon: "mdi:light-switch",
            action_type: "toggle",
            entity_id: lightSwitchEntities[0] || "",
            color: "amber",
          },
          snapshot: { label: "Foto", icon: "mdi:camera", action_type: "snapshot" },
          record: { label: "Gravar", icon: "mdi:record-rec", action_type: "record", color: "rose" },
          "ptz-toggle": { label: "PTZ", icon: "mdi:pan", action_type: "ptz-toggle" },
          fullscreen: { label: "Ampliar", icon: "mdi:fullscreen", action_type: "fullscreen" },
          "more-info": { label: "Info", icon: "mdi:information-outline", action_type: "more-info" },
          custom: { label: "Ação", icon: "mdi:script-text", action_type: "call-service", service: "" },
        };
        const base = presets[type];
        if (!base) return;
        if (type === "ptz-toggle") {
          draft.ptz = draft.ptz || { enabled: true, mode: "onvif", entities: {} };
          draft.ptz.enabled = true;
        }
        draft.buttons.push({
          id: `btn_${Date.now()}`,
          entity_id: "",
          service: "",
          service_data: {},
          color: "auto",
          ...base,
        });
        this._renderModal();
      });
    });

    root.querySelector("#ed-add-entity-btn")?.addEventListener("click", () => {
      const sel = root.querySelector("#ed-add-entity-select");
      if (!sel || !sel.value) return;
      draft.buttons.push(suggestButtonFromEntity(sel.value, this._hass));
      this._renderModal();
    });

    // Button rows editing
    root.querySelectorAll(".vd-btn-editor-row").forEach((row) => {
      const bIdx = Number(row.getAttribute("data-bidx"));
      const btn = draft.buttons[bIdx];
      if (!btn) return;

      row.querySelectorAll("[data-bfield]").forEach((input) => {
        const field = input.getAttribute("data-bfield");
        input.addEventListener("input", (e) => {
          btn[field] = e.target.value;
        });
        input.addEventListener("change", (e) => {
          btn[field] = e.target.value;
          if (field === "action_type") this._renderModal();
        });
      });

      row.querySelectorAll("[data-bmove]").forEach((mv) => {
        mv.addEventListener("click", () => {
          const dir = Number(mv.getAttribute("data-bmove"));
          const target = bIdx + dir;
          if (target < 0 || target >= draft.buttons.length) return;
          const [item] = draft.buttons.splice(bIdx, 1);
          draft.buttons.splice(target, 0, item);
          this._renderModal();
        });
      });

      row.querySelector("[data-bdel]")?.addEventListener("click", () => {
        draft.buttons.splice(bIdx, 1);
        this._renderModal();
      });
    });

    // PTZ fields
    root.querySelector("#ed-ptz-enabled")?.addEventListener("change", (e) => {
      draft.ptz = draft.ptz || { mode: "onvif", entities: {} };
      draft.ptz.enabled = e.target.checked;
      this._renderModal();
    });
    root.querySelector("#ed-ptz-mode")?.addEventListener("change", (e) => {
      draft.ptz.mode = e.target.value;
      this._renderModal();
    });
    root.querySelector("#ed-ptz-inline")?.addEventListener("change", (e) => {
      draft.ptz.show_inline = e.target.checked;
    });
    root.querySelectorAll("[data-ptz-key]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        draft.ptz.entities = draft.ptz.entities || {};
        draft.ptz.entities[inp.getAttribute("data-ptz-key")] = e.target.value;
      });
    });

    // Save camera
    root.querySelector("#ed-save")?.addEventListener("click", async () => {
      if (!draft.entity_id?.trim()) {
        this._showToast("Informe a entidade da câmera!");
        return;
      }
      if (this._editingCameraIndex === -1) {
        this._config.cameras.push(draft);
      } else {
        this._config.cameras[this._editingCameraIndex] = draft;
      }
      this._editingDraft = null;
      this._editingCameraIndex = null;
      await this._saveConfig();
      this._renderAll();
    });
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("vision-dock-panel")
) {
  customElements.define("vision-dock-panel", VisionDockPanel);
}
