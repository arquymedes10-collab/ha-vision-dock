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

const CARD_STYLES = `
  ${SHARED_STYLES}

  :host {
    display: block;
  }

  .vd-card-grid {
    display: grid;
    grid-template-columns: repeat(var(--vd-card-cols, 1), minmax(0, 1fr));
    gap: 14px;
  }

  @media (max-width: 720px) {
    .vd-card-grid {
      grid-template-columns: 1fr;
    }
  }

  .vd-fs-backdrop {
    position: fixed;
    inset: 0;
    z-index: 999;
    background: rgba(3, 6, 14, 0.80);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
  }

  .vd-fs-modal {
    width: 100%;
    max-width: 1040px;
    border-radius: 24px;
    background: linear-gradient(170deg, rgba(22, 31, 51, 0.96) 0%, rgba(11, 16, 29, 0.98) 100%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }

  .vd-fs-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .vd-fs-header h3 {
    margin: 0;
    font-size: 16px;
    color: #f8fafc;
  }

  .vd-fs-body {
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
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

  .vd-card-toast {
    position: fixed;
    bottom: 22px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    padding: 9px 16px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.94);
    border: 1px solid rgba(56, 189, 248, 0.45);
    color: #f8fafc;
    font-size: 13px;
    font-weight: 600;
  }
`;

export class VisionDockCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._config = null;
    this._tiles = [];
    this._fullscreenCam = null;
    this._toastTimer = null;
  }

  static getConfigElement() {
    return document.createElement("vision-dock-card-editor");
  }

  static getStubConfig(hass) {
    const firstCamera = Object.keys(hass?.states || {}).find((id) =>
      id.startsWith("camera.")
    );
    return {
      entity: firstCamera || "camera.exemplo",
      name: "",
      aspect_ratio: "16:9",
      stream_mode: "live",
      buttons: [
        { label: "Foto", icon: "mdi:camera", action_type: "snapshot" },
        { label: "Ampliar", icon: "mdi:fullscreen", action_type: "fullscreen" },
      ],
      ptz: { enabled: false, mode: "onvif", show_inline: false },
    };
  }

  setConfig(config) {
    if (!config || (!config.entity && !Array.isArray(config.cameras))) {
      throw new Error("Defina 'entity' (camera.*) ou 'cameras' na configuração do card.");
    }
    this._config = config;
    this._render();
  }

  set hass(value) {
    this._hass = value;
    this._tiles.forEach((tile) => {
      tile.hass = value;
    });
  }

  getCardSize() {
    return 4;
  }

  _normalizeCameras() {
    if (!this._config) return [];
    if (Array.isArray(this._config.cameras) && this._config.cameras.length > 0) {
      return this._config.cameras.map((cam, i) => ({
        id: cam.id || `card_cam_${i}`,
        entity_id: cam.entity_id || cam.entity,
        name: cam.name || "",
        stream_mode: cam.stream_mode || "live",
        aspect_ratio: cam.aspect_ratio || "16:9",
        refresh_interval: cam.refresh_interval || 3,
        muted: cam.muted ?? true,
        show_status_badge: cam.show_status_badge ?? true,
        show_quick_snapshot: cam.show_quick_snapshot ?? true,
        show_quick_fullscreen: cam.show_quick_fullscreen ?? true,
        ptz: cam.ptz || { enabled: false, mode: "onvif", show_inline: false },
        buttons: cam.buttons || [],
      }));
    }

    return [
      {
        id: "card_single",
        entity_id: this._config.entity,
        name: this._config.name || "",
        stream_mode: this._config.stream_mode || "live",
        aspect_ratio: this._config.aspect_ratio || "16:9",
        refresh_interval: this._config.refresh_interval || 3,
        muted: this._config.muted ?? true,
        show_status_badge: this._config.show_status_badge ?? true,
        show_quick_snapshot: this._config.show_quick_snapshot ?? true,
        show_quick_fullscreen: this._config.show_quick_fullscreen ?? true,
        ptz: this._config.ptz || { enabled: false, mode: "onvif", show_inline: false },
        buttons: this._config.buttons || [],
      },
    ];
  }

  _showToast(message) {
    const existing = this.shadowRoot.getElementById("vd-card-toast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.id = "vd-card-toast";
    toast.className = "vd-card-toast";
    toast.textContent = message;
    this.shadowRoot.appendChild(toast);
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.remove(), 2200);
  }

  _render() {
    if (!this._config) return;
    const cameras = this._normalizeCameras();
    const cols = Number(this._config.columns) || (cameras.length > 1 ? 2 : 1);

    this._tiles = [];
    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>
      <div class="vd-card-grid" id="card-grid" style="--vd-card-cols:${cols};"></div>
      <div id="card-modal-root"></div>
    `;

    const grid = this.shadowRoot.getElementById("card-grid");
    cameras.forEach((cam, idx) => {
      const tile = document.createElement("vision-dock-camera-tile");
      tile.hass = this._hass;
      tile.camera = cam;
      tile.editMode = false;
      tile.positionInfo = { index: idx, total: cameras.length };

      tile.addEventListener("tile-fullscreen", () => {
        this._fullscreenCam = cam;
        this._renderFullscreen();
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

      this._tiles.push(tile);
      grid.appendChild(tile);
    });
  }

  _renderFullscreen() {
    const root = this.shadowRoot.getElementById("card-modal-root");
    if (!root) return;
    const cam = this._fullscreenCam;
    if (!cam) {
      root.innerHTML = "";
      return;
    }

    const stateObj = this._hass?.states?.[cam.entity_id];
    const title = cam.name || stateObj?.attributes?.friendly_name || cam.entity_id;
    const buttons = cam.buttons || [];

    root.innerHTML = `
      <div class="vd-fs-backdrop" id="card-fs-bg">
        <div class="vd-fs-modal">
          <div class="vd-fs-header">
            <h3>${escapeHtml(title)}</h3>
            <button class="vd-icon-pill" id="card-fs-close">${renderIcon("mdi:close", 18)}</button>
          </div>
          <div class="vd-fs-body">
            <div class="vd-fs-video" id="card-fs-slot"></div>
            <div class="vd-buttons-row">
              ${buttons
                .map((btn, idx) => {
                  const st = btn.entity_id ? this._hass?.states?.[btn.entity_id] : null;
                  const active = isEntityActive(st);
                  const accent = getEntityAccent(btn.entity_id, st, btn.color);
                  return `
                    <button class="vd-ctrl-btn ${active ? `is-active accent-${escapeHtml(accent)}` : ""}" data-cfs-btn="${idx}">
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
                  <button class="vd-ptz-btn" data-cfs-ptz="up">${renderIcon("mdi:chevron-up", 18)}</button>
                  <div></div>
                  <button class="vd-ptz-btn" data-cfs-ptz="left">${renderIcon("mdi:chevron-left", 18)}</button>
                  <button class="vd-ptz-btn" data-cfs-ptz="home">${renderIcon("mdi:home", 15)}</button>
                  <button class="vd-ptz-btn" data-cfs-ptz="right">${renderIcon("mdi:chevron-right", 18)}</button>
                  <div></div>
                  <button class="vd-ptz-btn" data-cfs-ptz="down">${renderIcon("mdi:chevron-down", 18)}</button>
                  <div></div>
                </div>
                <div class="vd-ptz-meta"><strong>Controle PTZ</strong></div>
                <div class="vd-ptz-zoom">
                  <button class="vd-ptz-btn" data-cfs-ptz="zoom_in">${renderIcon("mdi:plus", 17)}</button>
                  <button class="vd-ptz-btn" data-cfs-ptz="zoom_out">${renderIcon("mdi:minus", 17)}</button>
                </div>
              </div>
            `
                : ""
            }
          </div>
        </div>
      </div>
    `;

    const slot = root.querySelector("#card-fs-slot");
    if (
      typeof customElements !== "undefined" &&
      customElements.get("ha-camera-stream") &&
      stateObj
    ) {
      const stream = document.createElement("ha-camera-stream");
      stream.hass = this._hass;
      stream.stateObj = stateObj;
      stream.controls = true;
      stream.muted = false;
      slot.appendChild(stream);
    } else if (stateObj?.attributes?.entity_picture) {
      const img = document.createElement("img");
      img.src = `${stateObj.attributes.entity_picture}&_cfs=${Date.now()}`;
      slot.appendChild(img);
    }

    const close = () => {
      this._fullscreenCam = null;
      this._renderFullscreen();
    };
    root.querySelector("#card-fs-close")?.addEventListener("click", close);
    root.querySelector("#card-fs-bg")?.addEventListener("click", (e) => {
      if (e.target.id === "card-fs-bg") close();
    });

    root.querySelectorAll("[data-cfs-btn]").forEach((el) => {
      el.addEventListener("click", () => {
        const btn = buttons[Number(el.getAttribute("data-cfs-btn"))];
        if (!btn) return;
        executeButtonAction(this._hass, cam, btn, {
          onFullscreen: close,
          onNotify: (msg) => this._showToast(msg),
        });
      });
    });

    root.querySelectorAll("[data-cfs-ptz]").forEach((el) => {
      el.addEventListener("click", () => {
        executePtz(this._hass, cam, el.getAttribute("data-cfs-ptz"), (msg) =>
          this._showToast(msg)
        );
      });
    });
  }
}

/**
 * Visual Card Editor for Lovelace UI (<vision-dock-card-editor>)
 */
export class VisionDockCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._config = {};
  }

  set hass(value) {
    const hadHass = Boolean(this._hass);
    this._hass = value;
    if (!hadHass) this._render();
  }

  setConfig(config) {
    this._config = structuredClone(config || {});
    this._render();
  }

  _fireConfigChanged() {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }

  _getEntities(prefix) {
    return Object.keys(this._hass?.states || {})
      .filter((id) => id.startsWith(`${prefix}.`))
      .sort();
  }

  _render() {
    const cameras = this._getEntities("camera");
    const lightSwitchEntities = [
      ...this._getEntities("light"),
      ...this._getEntities("switch"),
    ];
    const otherEntities = [
      ...this._getEntities("cover"),
      ...this._getEntities("lock"),
      ...this._getEntities("siren"),
      ...this._getEntities("script"),
      ...this._getEntities("button"),
      ...this._getEntities("input_boolean"),
    ];
    const entities = [...lightSwitchEntities, ...otherEntities];
    const renderEntityOpts = (ids) =>
      ids
        .map((id) => {
          const fn = this._hass?.states?.[id]?.attributes?.friendly_name;
          return `<option value="${escapeHtml(id)}">${escapeHtml(
            fn ? `${fn} (${id})` : id
          )}</option>`;
        })
        .join("");
    const buttons = this._config.buttons || [];
    const ptz = this._config.ptz || { enabled: false, mode: "onvif", show_inline: false };

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--paper-font-body1_-_font-family, sans-serif);
        }
        .ed-wrap {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .ed-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 10px;
        }
        .ed-field {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ed-field label {
          font-size: 12px;
          font-weight: 600;
          opacity: 0.8;
        }
        .ed-field input, .ed-field select {
          padding: 8px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, #444);
          background: var(--card-background-color, #1c1c1c);
          color: var(--primary-text-color, #fff);
        }
        .ed-box {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid var(--divider-color, #333);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ed-row {
          display: grid;
          grid-template-columns: 1fr 0.9fr 0.9fr 1.1fr 0.7fr auto;
          gap: 6px;
          align-items: center;
        }
        .ed-row input, .ed-row select {
          padding: 6px 8px;
          border-radius: 6px;
          border: 1px solid var(--divider-color, #444);
          background: var(--card-background-color, #1c1c1c);
          color: var(--primary-text-color, #fff);
          min-width: 0;
          font-size: 12px;
        }
        .ed-btn {
          padding: 6px 10px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, #444);
          background: var(--secondary-background-color, #2a2a2a);
          color: var(--primary-text-color, #fff);
          cursor: pointer;
          font-size: 12px;
        }
      </style>

      <div class="ed-wrap">
        <div class="ed-grid">
          <div class="ed-field">
            <label>Câmera</label>
            <select id="ce-entity">
              ${
                cameras.length > 0
                  ? cameras
                      .map(
                        (id) =>
                          `<option value="${escapeHtml(id)}" ${
                            this._config.entity === id ? "selected" : ""
                          }>${escapeHtml(id)}</option>`
                      )
                      .join("")
                  : `<option value="${escapeHtml(this._config.entity || "")}">${escapeHtml(
                      this._config.entity || "camera.exemplo"
                    )}</option>`
              }
            </select>
          </div>
          <div class="ed-field">
            <label>Nome Personalizado</label>
            <input id="ce-name" type="text" value="${escapeHtml(this._config.name || "")}" placeholder="Opcional" />
          </div>
          <div class="ed-field">
            <label>Modo de Vídeo</label>
            <select id="ce-stream">
              <option value="live" ${this._config.stream_mode !== "snapshot" ? "selected" : ""}>Ao Vivo</option>
              <option value="snapshot" ${this._config.stream_mode === "snapshot" ? "selected" : ""}>Snapshot</option>
            </select>
          </div>
          <div class="ed-field">
            <label>Proporção</label>
            <select id="ce-aspect">
              <option value="16:9" ${this._config.aspect_ratio !== "4:3" ? "selected" : ""}>16:9</option>
              <option value="4:3" ${this._config.aspect_ratio === "4:3" ? "selected" : ""}>4:3</option>
              <option value="auto" ${this._config.aspect_ratio === "auto" ? "selected" : ""}>Auto</option>
            </select>
          </div>
        </div>

        <div class="ed-box">
          <strong>Botões Abaixo da Câmera</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <select id="ce-add-ent" style="flex:1;padding:7px;border-radius:8px;background:var(--card-background-color,#1c1c1c);color:var(--primary-text-color,#fff);border:1px solid var(--divider-color,#444);">
              <option value="">Adicionar entidade (luz, interruptor, portão…)</option>
              ${
                lightSwitchEntities.length > 0
                  ? `<optgroup label="Luzes e Interruptores">${renderEntityOpts(
                      lightSwitchEntities
                    )}</optgroup>`
                  : ""
              }
              ${
                otherEntities.length > 0
                  ? `<optgroup label="Portões, Sirenes e Scripts">${renderEntityOpts(
                      otherEntities
                    )}</optgroup>`
                  : ""
              }
            </select>
            <button class="ed-btn" id="ce-add-ent-btn" type="button">+ Entidade</button>
            <button class="ed-btn" id="ce-add-light" type="button">+ Luz / Interruptor</button>
            <button class="ed-btn" id="ce-add-snap" type="button">+ Foto</button>
            <button class="ed-btn" id="ce-add-ptz" type="button">+ PTZ</button>
          </div>

          <datalist id="ce-entities-datalist">
            ${entities.map((id) => `<option value="${escapeHtml(id)}"></option>`).join("")}
          </datalist>

          ${buttons
            .map(
              (b, i) => `
            <div class="ed-row" data-idx="${i}">
              <input type="text" data-f="label" value="${escapeHtml(b.label)}" placeholder="Rótulo" />
              <input type="text" data-f="icon" value="${escapeHtml(b.icon)}" placeholder="mdi:lightbulb" />
              <select data-f="action_type">
                <option value="toggle" ${b.action_type === "toggle" ? "selected" : ""}>Alternar</option>
                <option value="call-service" ${b.action_type === "call-service" ? "selected" : ""}>Serviço</option>
                <option value="snapshot" ${b.action_type === "snapshot" ? "selected" : ""}>Foto</option>
                <option value="record" ${b.action_type === "record" ? "selected" : ""}>Gravar</option>
                <option value="ptz-toggle" ${b.action_type === "ptz-toggle" ? "selected" : ""}>PTZ</option>
                <option value="fullscreen" ${b.action_type === "fullscreen" ? "selected" : ""}>Ampliar</option>
              </select>
              <input type="text" list="ce-entities-datalist" data-f="${
                b.action_type === "call-service" ? "service" : "entity_id"
              }" value="${escapeHtml(
                b.action_type === "call-service" ? b.service || "" : b.entity_id || ""
              )}" placeholder="Entidade / Serviço" />
              <select data-f="color">
                <option value="auto" ${(b.color || "auto") === "auto" ? "selected" : ""}>Auto</option>
                <option value="amber" ${b.color === "amber" ? "selected" : ""}>Âmbar</option>
                <option value="emerald" ${b.color === "emerald" ? "selected" : ""}>Verde</option>
                <option value="rose" ${b.color === "rose" ? "selected" : ""}>Vermelho</option>
                <option value="sky" ${b.color === "sky" ? "selected" : ""}>Azul</option>
              </select>
              <button class="ed-btn" data-del="${i}" type="button">✕</button>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="ed-box">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
            <input type="checkbox" id="ce-ptz-on" ${ptz.enabled ? "checked" : ""} />
            <strong>Ativar Controles PTZ</strong>
          </label>
          ${
            ptz.enabled
              ? `
            <div class="ed-grid">
              <div class="ed-field">
                <label>Modo PTZ</label>
                <select id="ce-ptz-mode">
                  <option value="onvif" ${ptz.mode !== "entities" ? "selected" : ""}>ONVIF</option>
                  <option value="entities" ${ptz.mode === "entities" ? "selected" : ""}>Entidades</option>
                </select>
              </div>
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;margin-top:18px;">
                <input type="checkbox" id="ce-ptz-inline" ${ptz.show_inline ? "checked" : ""} />
                Mostrar PTZ sempre aberto
              </label>
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;

    this.shadowRoot.getElementById("ce-entity")?.addEventListener("change", (e) => {
      this._config.entity = e.target.value;
      this._fireConfigChanged();
    });
    this.shadowRoot.getElementById("ce-name")?.addEventListener("input", (e) => {
      this._config.name = e.target.value;
      this._fireConfigChanged();
    });
    this.shadowRoot.getElementById("ce-stream")?.addEventListener("change", (e) => {
      this._config.stream_mode = e.target.value;
      this._fireConfigChanged();
    });
    this.shadowRoot.getElementById("ce-aspect")?.addEventListener("change", (e) => {
      this._config.aspect_ratio = e.target.value;
      this._fireConfigChanged();
    });

    this.shadowRoot.getElementById("ce-add-ent-btn")?.addEventListener("click", () => {
      const val = this.shadowRoot.getElementById("ce-add-ent")?.value;
      if (!val) return;
      this._config.buttons = [...(this._config.buttons || []), suggestButtonFromEntity(val, this._hass)];
      this._fireConfigChanged();
      this._render();
    });

    this.shadowRoot.getElementById("ce-add-light")?.addEventListener("click", () => {
      this._config.buttons = [
        ...(this._config.buttons || []),
        {
          label: "Luz",
          icon: "mdi:light-switch",
          action_type: "toggle",
          entity_id: lightSwitchEntities[0] || "",
          color: "amber",
        },
      ];
      this._fireConfigChanged();
      this._render();
    });

    this.shadowRoot.getElementById("ce-add-snap")?.addEventListener("click", () => {
      this._config.buttons = [
        ...(this._config.buttons || []),
        { label: "Foto", icon: "mdi:camera", action_type: "snapshot" },
      ];
      this._fireConfigChanged();
      this._render();
    });

    this.shadowRoot.getElementById("ce-add-ptz")?.addEventListener("click", () => {
      this._config.ptz = { ...(this._config.ptz || {}), enabled: true };
      this._config.buttons = [
        ...(this._config.buttons || []),
        { label: "PTZ", icon: "mdi:pan", action_type: "ptz-toggle" },
      ];
      this._fireConfigChanged();
      this._render();
    });

    this.shadowRoot.querySelectorAll(".ed-row").forEach((row) => {
      const idx = Number(row.getAttribute("data-idx"));
      const btn = this._config.buttons[idx];
      row.querySelectorAll("[data-f]").forEach((inp) => {
        inp.addEventListener("change", (e) => {
          btn[inp.getAttribute("data-f")] = e.target.value;
          this._fireConfigChanged();
          if (inp.getAttribute("data-f") === "action_type") this._render();
        });
      });
      row.querySelector("[data-del]")?.addEventListener("click", () => {
        this._config.buttons.splice(idx, 1);
        this._fireConfigChanged();
        this._render();
      });
    });

    this.shadowRoot.getElementById("ce-ptz-on")?.addEventListener("change", (e) => {
      this._config.ptz = { ...(this._config.ptz || {}), enabled: e.target.checked };
      this._fireConfigChanged();
      this._render();
    });
    this.shadowRoot.getElementById("ce-ptz-mode")?.addEventListener("change", (e) => {
      this._config.ptz = { ...(this._config.ptz || {}), mode: e.target.value };
      this._fireConfigChanged();
    });
    this.shadowRoot.getElementById("ce-ptz-inline")?.addEventListener("change", (e) => {
      this._config.ptz = { ...(this._config.ptz || {}), show_inline: e.target.checked };
      this._fireConfigChanged();
    });
  }
}

if (typeof customElements !== "undefined") {
  if (!customElements.get("vision-dock-card")) {
    customElements.define("vision-dock-card", VisionDockCard);
  }
  if (!customElements.get("vision-dock-card-editor")) {
    customElements.define("vision-dock-card-editor", VisionDockCardEditor);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "vision-dock-card")) {
    window.customCards.push({
      type: "vision-dock-card",
      name: "Vision Dock Camera Card",
      description:
        "Card Glassmorphism moderno para câmeras com botões de controle e PTZ abaixo da imagem.",
      preview: true,
    });
  }
}
