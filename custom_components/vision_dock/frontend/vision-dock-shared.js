/**
 * Vision Dock - Shared Glassmorphism Design System, Icon Helpers & Camera Tile Component
 */

export const VERSION = "1.1.0";

const SVG_ICONS = {
  "mdi:cctv":
    '<path d="M2 8v4l3 1v-2l9-3 3 2 2-1.5L17 4 4 8H2zm3 6l-1 4h2l.8-3.2L12 17l1-2-8-1zm14.5-3.5L17 12l2.5 2.5L22 12l-2.5-1.5z"/>',
  "mdi:camera":
    '<path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m8 3a5 5 0 0 0-5 5 5 5 0 0 0 5 5 5 5 0 0 0 5-5 5 5 0 0 0-5-5m0 2a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3z"/>',
  "mdi:fullscreen":
    '<path d="M5 5h5v2H7v3H5V5m9 0h5v5h-2V7h-3V5m3 9h2v5h-5v-2h3v-3M7 14v3h3v2H5v-5h2z"/>',
  "mdi:close":
    '<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>',
  "mdi:lightbulb":
    '<path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1z"/>',
  "mdi:lightbulb-on":
    '<path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1z"/>',
  "mdi:light-switch":
    '<path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m0 2v16h10V4H7m3 4h4v8h-4V8m1 1v3h2V9h-2z"/>',
  "mdi:gate":
    '<path d="M9 6v12H7V6h2m4 0v12h-2V6h2m4 0v12h-2V6h2M3 4h2v16H3V4m16 0h2v16h-2V4M5 10h14v2H5v-2z"/>',
  "mdi:lock":
    '<path d="M12 17a2 2 0 0 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0 2 2m6-9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h1V6a5 5 0 0 1 5-5 5 5 0 0 1 5 5v2h1m-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/>',
  "mdi:lock-open":
    '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5-2.28 0-4.27 1.54-4.84 3.75l1.94.5C9.46 3.84 10.63 3 12 3c1.65 0 3 1.35 3 3v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2m-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
  "mdi:alarm-light":
    '<path d="M12 2L14 5H10L12 2M4.93 4.93L7.05 7.05L5.64 8.46L3.5 6.34L4.93 4.93M19.07 4.93L20.5 6.34L18.36 8.46L16.95 7.05L19.07 4.93M7 14A5 5 0 0 1 12 9A5 5 0 0 1 17 14V18H7V14M6 19H18V21H6V19Z"/>',
  "mdi:record-rec":
    '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
  "mdi:volume-high":
    '<path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77 0-4.28-2.99-7.86-7-8.77M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M3 9v6h4l5 5V4L7 9H3z"/>',
  "mdi:volume-off":
    '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63m2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71M4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3M12 4L9.91 6.09 12 8.18V4z"/>',
  "mdi:pan":
    '<path d="M12 2l3 3h-2v4h-2V5H9l3-3m0 20l-3-3h2v-4h2v4h2l-3 3M2 12l3-3v2h4v2H5v2l-3-3m20 0l-3 3v-2h-4v-2h4V9l3 3z"/>',
  "mdi:chevron-up": '<path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z"/>',
  "mdi:chevron-down": '<path d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6-6-6 1.41-1.41z"/>',
  "mdi:chevron-left": '<path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/>',
  "mdi:chevron-right": '<path d="M8.59 16.58L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>',
  "mdi:plus": '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>',
  "mdi:minus": '<path d="M19 13H5v-2h14v2z"/>',
  "mdi:home": '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z"/>',
  "mdi:cog":
    '<path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97s-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1s.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/>',
  "mdi:delete":
    '<path d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12z"/>',
  "mdi:drag":
    '<path d="M9 3h2v2H9V3m4 0h2v2h-2V3M9 7h2v2H9V7m4 0h2v2h-2V7m-4 4h2v2H9v-2m4 0h2v2h-2v-2m-4 4h2v2H9v-2m4 0h2v2h-2v-2m-4 4h2v2H9v-2m4 0h2v2h-2v-2z"/>',
  "mdi:resize":
    '<path d="M10 21H5a2 2 0 0 1-2-2v-5h2v5h5v2m11-7v5a2 2 0 0 1-2 2h-5v-2h5v-5h2M5 10V5h5V3H5a2 2 0 0 0-2 2v5h2m14-5v5h2V5a2 2 0 0 0-2-2h-5v2h5z"/>',
  "mdi:star":
    '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27z"/>',
  "mdi:power":
    '<path d="M16.56 5.44l-1.45 1.45A5.969 5.969 0 0 1 18 12a6 6 0 0 1-6 6 6 6 0 0 1-6-6c0-2.17 1.16-4.06 2.88-5.12L7.44 5.44A7.961 7.961 0 0 0 4 12a8 8 0 0 0 8 8 8 8 0 0 0 8-8c0-2.72-1.36-5.12-3.44-6.56M13 3h-2v10h2V3z"/>',
  "mdi:script-text":
    '<path d="M17 20H5V7H3v13a2 2 0 0 0 2 2h12v-2m2-16H7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m-1 8h-8v-2h8v2m0-4h-8V6h8v2m-4 8h-4v-2h4v2z"/>',
  "mdi:gesture-tap-button":
    '<path d="M10 9a1 1 0 0 1 1-1 1 1 0 0 1 1 1v4.47l1.21.13 4.94 2.19c.53.24.85.77.85 1.35v2.86c-.02.98-.82 1.76-1.8 1.76H11c-.46 0-.9-.18-1.22-.51L5.2 17.6a.75.75 0 0 1 .1-1.15c.25-.2.6-.2.85-.01L9 18.5V9m8-4a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v3h2V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3h2V5z"/>',
  "mdi:check":
    '<path d="M21 7L9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59 21 7z"/>',
  "mdi:pencil":
    '<path d="M20.71 7.04c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.37-.39-1.02-.39-1.41 0l-1.84 1.83 3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75L3 17.25z"/>',
  "mdi:refresh":
    '<path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>',
  "mdi:information-outline":
    '<path d="M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2v6z"/>',
};

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderIcon(iconName, size = 18) {
  const safeIcon = escapeHtml(iconName || "mdi:gesture-tap-button");
  if (typeof customElements !== "undefined" && customElements.get("ha-icon")) {
    return `<ha-icon icon="${safeIcon}" style="--mdc-icon-size:${size}px;width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;"></ha-icon>`;
  }
  const path = SVG_ICONS[iconName] || SVG_ICONS["mdi:gesture-tap-button"];
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" style="flex-shrink:0;">${path}</svg>`;
}

export function isEntityActive(stateObj) {
  if (!stateObj) return false;
  const state = String(stateObj.state || "").toLowerCase();
  return [
    "on",
    "open",
    "opening",
    "unlocked",
    "active",
    "recording",
    "streaming",
    "home",
    "true",
  ].includes(state);
}

export function getEntityAccent(entityId, stateObj, customColor = "auto") {
  if (customColor && customColor !== "auto") return customColor;
  const domain = String(entityId || "").split(".")[0];
  if (domain === "light") return "amber";
  if (domain === "siren" || domain === "alarm_control_panel") return "rose";
  if (domain === "lock") {
    return stateObj?.state === "unlocked" ? "amber" : "emerald";
  }
  if (domain === "cover" || domain === "switch" || domain === "fan") return "emerald";
  return "sky";
}

export function suggestButtonFromEntity(entityId, hass) {
  const domain = String(entityId || "").split(".")[0];
  const stateObj = hass?.states?.[entityId];
  const friendly = stateObj?.attributes?.friendly_name || entityId.split(".")[1] || "Ação";
  const shortLabel = friendly.length > 14 ? friendly.slice(0, 13) + "…" : friendly;
  const searchName = `${entityId} ${friendly}`.toLowerCase();
  const looksLikeLightSwitch =
    domain === "switch" &&
    /(luz|light|lamp|led|spot|teto|abajur|ilumin|luminaria|interruptor|refletor)/.test(
      searchName
    );

  const domainMap = {
    light: { icon: "mdi:lightbulb", action_type: "toggle", color: "amber" },
    switch: looksLikeLightSwitch
      ? { icon: "mdi:light-switch", action_type: "toggle", color: "amber" }
      : { icon: "mdi:power", action_type: "toggle", color: "emerald" },
    cover: { icon: "mdi:gate", action_type: "toggle", color: "emerald" },
    lock: { icon: "mdi:lock", action_type: "toggle", color: "emerald" },
    siren: { icon: "mdi:alarm-light", action_type: "toggle", color: "rose" },
    script: { icon: "mdi:script-text", action_type: "call-service", service: "script.turn_on", color: "sky" },
    button: { icon: "mdi:gesture-tap-button", action_type: "call-service", service: "button.press", color: "sky" },
    input_button: { icon: "mdi:gesture-tap-button", action_type: "call-service", service: "input_button.press", color: "sky" },
    input_boolean: { icon: "mdi:power", action_type: "toggle", color: "emerald" },
    fan: { icon: "mdi:power", action_type: "toggle", color: "sky" },
  };

  const preset = domainMap[domain] || {
    icon: "mdi:gesture-tap-button",
    action_type: "toggle",
    color: "auto",
  };

  return {
    id: `btn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    label: shortLabel,
    icon: stateObj?.attributes?.icon || preset.icon,
    action_type: preset.action_type,
    entity_id: entityId,
    service: preset.service || "",
    service_data: preset.service ? { entity_id: entityId } : {},
    color: preset.color,
    confirm: false,
  };
}

export async function executeButtonAction(hass, camConfig, btn, callbacks = {}) {
  if (btn.confirm) {
    const confirmed = window.confirm(`Confirmar ação "${btn.label}"?`);
    if (!confirmed) return;
  }

  const actionType = btn.action_type || "toggle";
  const notify = callbacks.onNotify || (() => {});

  if (actionType === "ptz-toggle") {
    callbacks.onTogglePtz?.();
    return;
  }

  if (actionType === "fullscreen") {
    callbacks.onFullscreen?.();
    return;
  }

  if (actionType === "more-info") {
    const target = btn.entity_id || camConfig.entity_id;
    callbacks.onMoreInfo?.(target);
    return;
  }

  if (actionType === "navigate" && btn.service) {
    window.history.pushState(null, "", btn.service);
    window.dispatchEvent(new Event("location-changed"));
    return;
  }

  if (actionType === "snapshot") {
    await triggerCameraSnapshot(hass, camConfig, notify);
    return;
  }

  if (actionType === "record") {
    if (!hass?.callService) {
      notify("Gravação acionada (modo preview)");
      return;
    }
    const ts = new Date().toISOString().replace(/[:.]/g, "-");
    const camSlug = (camConfig.entity_id || "camera").replace(/\./g, "_");
    await hass.callService("camera", "record", {
      entity_id: camConfig.entity_id,
      filename: `/config/www/snapshots/${camSlug}_${ts}.mp4`,
      duration: 30,
    });
    notify(`Gravação iniciada: ${camConfig.name || camConfig.entity_id}`);
    return;
  }

  if (actionType === "toggle" && btn.entity_id) {
    const domain = btn.entity_id.split(".")[0];
    if (!hass?.callService) {
      notify(`Alternado: ${btn.label}`);
      return;
    }
    if (domain === "lock") {
      const state = hass.states?.[btn.entity_id]?.state;
      await hass.callService("lock", state === "unlocked" ? "lock" : "unlock", {
        entity_id: btn.entity_id,
      });
    } else if (domain === "cover") {
      const state = hass.states?.[btn.entity_id]?.state;
      await hass.callService(
        "cover",
        state === "open" || state === "opening" ? "close_cover" : "open_cover",
        { entity_id: btn.entity_id }
      );
    } else if (domain === "button" || domain === "input_button") {
      await hass.callService(domain, "press", { entity_id: btn.entity_id });
    } else if (domain === "script") {
      await hass.callService("script", "turn_on", { entity_id: btn.entity_id });
    } else {
      await hass.callService("homeassistant", "toggle", { entity_id: btn.entity_id });
    }
    notify(`${btn.label} acionado`);
    return;
  }

  if (actionType === "call-service" && btn.service) {
    const [domain, service] = btn.service.split(".");
    if (!domain || !service) return;
    const payload = { ...(btn.service_data || {}) };
    if (btn.entity_id && !payload.entity_id) {
      payload.entity_id = btn.entity_id;
    }
    if (hass?.callService) {
      await hass.callService(domain, service, payload);
    }
    notify(`${btn.label} executado`);
  }
}

export async function triggerCameraSnapshot(hass, camConfig, notify = () => {}) {
  const entityId = camConfig.entity_id;
  if (!hass?.callService) {
    notify(`Snapshot capturado: ${camConfig.name || entityId}`);
    return;
  }

  try {
    const stateObj = hass.states?.[entityId];
    const picUrl = stateObj?.attributes?.entity_picture;
    if (picUrl) {
      const link = document.createElement("a");
      link.href = `${picUrl}&_t=${Date.now()}`;
      link.download = `${entityId.replace(".", "_")}_${Date.now()}.jpg`;
      link.target = "_blank";
      link.click();
    }
    await hass.callService("camera", "snapshot", {
      entity_id: entityId,
      filename: `/config/www/snapshots/${entityId.replace(".", "_")}_latest.jpg`,
    });
    notify(`Snapshot capturado: ${camConfig.name || entityId}`);
  } catch (err) {
    console.warn("Snapshot error:", err);
    notify("Snapshot enviado (verifique pasta /config/www/snapshots)");
  }
}

export async function executePtz(hass, camConfig, direction, notify = () => {}) {
  const ptz = camConfig.ptz || {};
  if (!ptz.enabled) return;

  const labels = {
    up: "Cima",
    down: "Baixo",
    left: "Esquerda",
    right: "Direita",
    zoom_in: "Zoom +",
    zoom_out: "Zoom -",
    home: "Posição Inicial",
  };

  if (ptz.mode === "entities") {
    const targetEntity = ptz.entities?.[direction];
    if (!targetEntity) {
      notify(`Entidade PTZ não configurada para ${labels[direction] || direction}`);
      return;
    }
    if (!hass?.callService) {
      notify(`PTZ: ${labels[direction] || direction}`);
      return;
    }
    const domain = targetEntity.split(".")[0];
    if (domain === "button" || domain === "input_button") {
      await hass.callService(domain, "press", { entity_id: targetEntity });
    } else if (domain === "script") {
      await hass.callService("script", "turn_on", { entity_id: targetEntity });
    } else {
      await hass.callService("homeassistant", "turn_on", { entity_id: targetEntity });
    }
    notify(`PTZ: ${labels[direction] || direction}`);
    return;
  }

  // Default: ONVIF PTZ
  if (!hass?.callService) {
    notify(`PTZ ONVIF: ${labels[direction] || direction}`);
    return;
  }

  const speed = Number(ptz.onvif_speed || 0.5);
  const distance = Number(ptz.onvif_distance || 0.3);

  const payload = {
    entity_id: camConfig.entity_id,
    speed,
    distance,
    move_mode: "ContinuousMove",
  };

  if (direction === "up") payload.tilt = "UP";
  else if (direction === "down") payload.tilt = "DOWN";
  else if (direction === "left") payload.pan = "LEFT";
  else if (direction === "right") payload.pan = "RIGHT";
  else if (direction === "zoom_in") payload.zoom = "ZOOM_IN";
  else if (direction === "zoom_out") payload.zoom = "ZOOM_OUT";
  else if (direction === "home") {
    payload.move_mode = "GotoPreset";
    payload.preset = "1";
  }

  try {
    await hass.callService("onvif", "ptz", payload);
    notify(`PTZ: ${labels[direction] || direction}`);
  } catch (err) {
    console.warn("ONVIF PTZ failed:", err);
    notify("Erro ao enviar comando PTZ (verifique integração ONVIF)");
  }
}

export const SHARED_STYLES = `
  :host {
    --vd-bg: #070b12;
    --vd-bg-elevated: rgba(16, 23, 38, 0.72);
    --vd-surface: rgba(18, 26, 43, 0.68);
    --vd-surface-strong: rgba(24, 34, 56, 0.88);
    --vd-border: rgba(255, 255, 255, 0.10);
    --vd-border-strong: rgba(255, 255, 255, 0.20);
    --vd-text: #f1f5f9;
    --vd-text-muted: #94a3b8;
    --vd-accent: #38bdf8;
    --vd-accent-glow: rgba(56, 189, 248, 0.25);
    --vd-emerald: #34d399;
    --vd-amber: #fbbf24;
    --vd-rose: #f87171;
    --vd-radius: 20px;
    --vd-radius-sm: 12px;
    --vd-shadow: 0 18px 42px rgba(0, 0, 0, 0.45);
    --vd-transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    color: var(--vd-text);
    font-family: "Inter", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  .vd-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    border-radius: var(--vd-radius);
    background: linear-gradient(165deg, rgba(28, 38, 61, 0.72) 0%, rgba(13, 19, 32, 0.82) 100%);
    border: 1px solid var(--vd-border);
    box-shadow: var(--vd-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px) saturate(160%);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    overflow: hidden;
    transition: var(--vd-transition);
  }

  .vd-tile:hover {
    border-color: var(--vd-border-strong);
    transform: translateY(-2px);
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  }

  .vd-tile.is-editing {
    border-color: rgba(56, 189, 248, 0.45);
    cursor: grab;
  }

  .vd-tile.is-dragging {
    opacity: 0.45;
    transform: scale(0.98);
  }

  .vd-tile.is-drag-over {
    border-color: var(--vd-accent);
    box-shadow: 0 0 0 2px var(--vd-accent-glow), var(--vd-shadow);
  }

  .vd-video-wrap {
    position: relative;
    width: 100%;
    flex: 1 1 auto;
    min-height: 190px;
    background: radial-gradient(circle at center, #131c2e 0%, #070b12 100%);
    overflow: hidden;
  }

  .vd-video-wrap.ratio-16-9 {
    aspect-ratio: 16 / 9;
  }

  .vd-video-wrap.ratio-4-3 {
    aspect-ratio: 4 / 3;
  }

  .vd-video-slot {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .vd-video-slot ha-camera-stream,
  .vd-video-slot img,
  .vd-video-slot video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .vd-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--vd-text-muted);
    font-size: 13px;
    padding: 24px;
    text-align: center;
  }

  .vd-scrim-top {
    position: absolute;
    inset: 0 0 auto 0;
    height: 76px;
    background: linear-gradient(180deg, rgba(6, 10, 18, 0.82) 0%, rgba(6, 10, 18, 0) 100%);
    pointer-events: none;
  }

  .vd-scrim-bottom {
    position: absolute;
    inset: auto 0 0 0;
    height: 44px;
    background: linear-gradient(0deg, rgba(6, 10, 18, 0.72) 0%, rgba(6, 10, 18, 0) 100%);
    pointer-events: none;
  }

  .vd-top-bar {
    position: absolute;
    top: 10px;
    left: 12px;
    right: 12px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    z-index: 2;
    pointer-events: none;
  }

  .vd-cam-identity {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    pointer-events: auto;
  }

  .vd-cam-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .vd-cam-name {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #fff;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 220px;
  }

  .vd-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 8px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    background: rgba(15, 23, 42, 0.68);
    border: 1px solid rgba(255, 255, 255, 0.14);
    backdrop-filter: blur(10px);
    color: var(--vd-text);
  }

  .vd-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--vd-emerald);
    box-shadow: 0 0 8px var(--vd-emerald);
  }

  .vd-dot.recording {
    background: var(--vd-rose);
    box-shadow: 0 0 10px var(--vd-rose);
    animation: vdPulse 1.4s infinite;
  }

  .vd-dot.offline {
    background: #64748b;
    box-shadow: none;
  }

  @keyframes vdPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(1.25); }
  }

  .vd-quick-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    pointer-events: auto;
  }

  .vd-icon-pill {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(15, 23, 42, 0.62);
    backdrop-filter: blur(12px);
    color: #e2e8f0;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: var(--vd-transition);
    padding: 0;
  }

  .vd-icon-pill:hover {
    background: rgba(56, 189, 248, 0.25);
    border-color: rgba(56, 189, 248, 0.5);
    color: #fff;
    transform: scale(1.06);
  }

  /* Edit mode bar floating over bottom of video */
  .vd-edit-bar {
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 10px;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 6px 8px;
    border-radius: 12px;
    background: rgba(9, 14, 24, 0.84);
    border: 1px solid rgba(56, 189, 248, 0.35);
    backdrop-filter: blur(14px);
  }

  .vd-edit-group {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .vd-edit-btn {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.06);
    color: #f8fafc;
    height: 28px;
    min-width: 28px;
    padding: 0 8px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    cursor: pointer;
    transition: var(--vd-transition);
  }

  .vd-edit-btn:hover {
    background: rgba(56, 189, 248, 0.22);
    border-color: rgba(56, 189, 248, 0.5);
  }

  .vd-edit-btn.danger:hover {
    background: rgba(248, 113, 113, 0.25);
    border-color: rgba(248, 113, 113, 0.6);
    color: #fecaca;
  }

  /* Bottom Control Dock (directly below the camera image) */
  .vd-control-dock {
    padding: 10px 12px 12px;
    background: linear-gradient(180deg, rgba(16, 24, 40, 0.86) 0%, rgba(10, 15, 26, 0.94) 100%);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .vd-buttons-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(74px, 1fr));
    gap: 8px;
  }

  .vd-ctrl-btn {
    appearance: none;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 9px 6px;
    border-radius: var(--vd-radius-sm);
    border: 1px solid rgba(255, 255, 255, 0.09);
    background: rgba(255, 255, 255, 0.045);
    color: var(--vd-text);
    font-size: 11px;
    font-weight: 500;
    cursor: pointer;
    transition: var(--vd-transition);
    min-height: 54px;
    overflow: hidden;
  }

  .vd-ctrl-btn:hover {
    background: rgba(255, 255, 255, 0.10);
    border-color: rgba(255, 255, 255, 0.20);
    transform: translateY(-1px);
  }

  .vd-ctrl-btn:active {
    transform: scale(0.96);
  }

  .vd-ctrl-btn .vd-ctrl-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    line-height: 1.1;
  }

  .vd-btn-dot {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(148, 163, 184, 0.38);
  }

  .vd-ctrl-btn.is-active .vd-btn-dot {
    background: currentColor;
    box-shadow: 0 0 8px currentColor;
  }

  .vd-ctrl-btn.is-add-btn {
    border-style: dashed;
    border-color: rgba(56, 189, 248, 0.42);
    color: #7dd3fc;
    background: rgba(56, 189, 248, 0.06);
  }

  .vd-ctrl-btn.is-add-btn:hover {
    background: rgba(56, 189, 248, 0.16);
    border-color: rgba(56, 189, 248, 0.65);
  }

  .vd-ctrl-btn.is-active.accent-amber {
    background: rgba(251, 191, 36, 0.18);
    border-color: rgba(251, 191, 36, 0.55);
    color: #fde68a;
    box-shadow: 0 0 18px rgba(251, 191, 36, 0.18);
  }

  .vd-ctrl-btn.is-active.accent-emerald {
    background: rgba(52, 211, 153, 0.18);
    border-color: rgba(52, 211, 153, 0.55);
    color: #a7f3d0;
    box-shadow: 0 0 18px rgba(52, 211, 153, 0.18);
  }

  .vd-ctrl-btn.is-active.accent-rose {
    background: rgba(248, 113, 113, 0.22);
    border-color: rgba(248, 113, 113, 0.6);
    color: #fecaca;
    box-shadow: 0 0 18px rgba(248, 113, 113, 0.22);
  }

  .vd-ctrl-btn.is-active.accent-sky {
    background: rgba(56, 189, 248, 0.20);
    border-color: rgba(56, 189, 248, 0.58);
    color: #bae6fd;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.20);
  }

  .vd-empty-dock {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: var(--vd-text-muted);
    padding: 4px 2px;
  }

  /* PTZ Pad inside bottom dock */
  .vd-ptz-dock {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 14px;
    background: rgba(8, 12, 22, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .vd-ptz-dpad {
    display: grid;
    grid-template-columns: repeat(3, 32px);
    grid-template-rows: repeat(3, 32px);
    gap: 4px;
  }

  .vd-ptz-btn {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.10);
    background: rgba(255, 255, 255, 0.06);
    color: var(--vd-text);
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: var(--vd-transition);
    padding: 0;
  }

  .vd-ptz-btn:hover {
    background: rgba(56, 189, 248, 0.22);
    border-color: rgba(56, 189, 248, 0.5);
    color: #fff;
  }

  .vd-ptz-btn:active {
    transform: scale(0.92);
  }

  .vd-ptz-zoom {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;
  }

  .vd-ptz-zoom .vd-ptz-btn {
    width: 40px;
    height: 34px;
  }

  .vd-ptz-meta {
    font-size: 11px;
    color: var(--vd-text-muted);
    text-align: right;
    line-height: 1.4;
  }
`;

/**
 * Reusable Camera Tile Web Component (<vision-dock-camera-tile>)
 */
export class VisionDockCameraTile extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._camera = null;
    this._editMode = false;
    this._index = 0;
    this._total = 1;
    this._ptzOpen = false;
    this._muted = true;
    this._snapshotTimer = null;
    this._renderedSignature = "";
  }

  set hass(value) {
    this._hass = value;
    this._syncState();
  }

  set camera(value) {
    const prevSig = this._camera
      ? `${this._camera.id}|${this._camera.entity_id}|${this._camera.stream_mode}|${this._camera.aspect_ratio}`
      : "";
    this._camera = value;
    if (typeof value?.muted === "boolean" && !this._hasUserToggledMute) {
      this._muted = value.muted;
    }
    const nextSig = value
      ? `${value.id}|${value.entity_id}|${value.stream_mode}|${value.aspect_ratio}`
      : "";
    if (prevSig !== nextSig || !this.shadowRoot.innerHTML) {
      this._render();
    } else {
      this._syncControlsAndMeta();
    }
  }

  set editMode(value) {
    const next = Boolean(value);
    if (this._editMode !== next) {
      this._editMode = next;
      this._render();
    }
  }

  set positionInfo({ index, total }) {
    this._index = index;
    this._total = total;
    this._syncEditBar();
  }

  connectedCallback() {
    if (!this.shadowRoot.innerHTML && this._camera) {
      this._render();
    }
  }

  disconnectedCallback() {
    this._clearSnapshotTimer();
  }

  _clearSnapshotTimer() {
    if (this._snapshotTimer) {
      clearInterval(this._snapshotTimer);
      this._snapshotTimer = null;
    }
  }

  _emit(name, detail = {}) {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail: { camera: this._camera, index: this._index, ...detail },
        bubbles: true,
        composed: true,
      })
    );
  }

  _render() {
    if (!this._camera) return;
    this._clearSnapshotTimer();

    const cam = this._camera;
    const ratioClass =
      cam.aspect_ratio === "4:3"
        ? "ratio-4-3"
        : cam.aspect_ratio === "auto"
        ? "ratio-auto"
        : "ratio-16-9";

    this.shadowRoot.innerHTML = `
      <style>${SHARED_STYLES}</style>
      <article class="vd-tile ${this._editMode ? "is-editing" : ""}" draggable="${
      this._editMode ? "true" : "false"
    }">
        <div class="vd-video-wrap ${ratioClass}">
          <div class="vd-video-slot" id="video-slot"></div>
          <div class="vd-scrim-top"></div>
          <div class="vd-scrim-bottom"></div>

          <div class="vd-top-bar">
            <div class="vd-cam-identity">
              <div class="vd-cam-title-row">
                <span class="vd-cam-name" id="cam-name"></span>
              </div>
              <div id="status-badge-wrap"></div>
            </div>

            <div class="vd-quick-actions">
              <button class="vd-icon-pill" id="btn-mute" title="Alternar áudio">
                ${renderIcon(this._muted ? "mdi:volume-off" : "mdi:volume-high", 16)}
              </button>
              ${
                cam.show_quick_snapshot !== false
                  ? `<button class="vd-icon-pill" id="btn-snap" title="Tirar Foto">${renderIcon(
                      "mdi:camera",
                      16
                    )}</button>`
                  : ""
              }
              ${
                cam.show_quick_fullscreen !== false
                  ? `<button class="vd-icon-pill" id="btn-full" title="Tela Cheia">${renderIcon(
                      "mdi:fullscreen",
                      16
                    )}</button>`
                  : ""
              }
            </div>
          </div>

          <div class="vd-edit-bar" id="edit-bar" style="display:${
            this._editMode ? "flex" : "none"
          };"></div>
        </div>

        <div class="vd-control-dock">
          <div class="vd-buttons-row" id="buttons-row"></div>
          <div id="ptz-container"></div>
        </div>
      </article>
    `;

    this._bindTileEvents();
    this._mountVideoElement();
    this._syncState();
  }

  _bindTileEvents() {
    const tile = this.shadowRoot.querySelector(".vd-tile");
    const videoSlot = this.shadowRoot.getElementById("video-slot");

    videoSlot?.addEventListener("dblclick", () => {
      if (!this._editMode) this._emit("tile-fullscreen");
    });

    this.shadowRoot.getElementById("btn-mute")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._hasUserToggledMute = true;
      this._muted = !this._muted;
      const streamEl = videoSlot?.querySelector("ha-camera-stream");
      if (streamEl) streamEl.muted = this._muted;
      this.shadowRoot.getElementById("btn-mute").innerHTML = renderIcon(
        this._muted ? "mdi:volume-off" : "mdi:volume-high",
        16
      );
    });

    this.shadowRoot.getElementById("btn-snap")?.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerCameraSnapshot(this._hass, this._camera, (msg) =>
        this._emit("tile-notify", { message: msg })
      );
    });

    this.shadowRoot.getElementById("btn-full")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-fullscreen");
    });

    // Drag and Drop handlers
    tile?.addEventListener("dragstart", (e) => {
      if (!this._editMode) {
        e.preventDefault();
        return;
      }
      tile.classList.add("is-dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(this._index));
      this._emit("tile-drag-start", { index: this._index });
    });

    tile?.addEventListener("dragend", () => {
      tile.classList.remove("is-dragging");
      tile.classList.remove("is-drag-over");
    });

    tile?.addEventListener("dragover", (e) => {
      if (!this._editMode) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      tile.classList.add("is-drag-over");
    });

    tile?.addEventListener("dragleave", () => {
      tile.classList.remove("is-drag-over");
    });

    tile?.addEventListener("drop", (e) => {
      if (!this._editMode) return;
      e.preventDefault();
      tile.classList.remove("is-drag-over");
      const fromIndex = Number(e.dataTransfer.getData("text/plain"));
      if (!Number.isNaN(fromIndex) && fromIndex !== this._index) {
        this._emit("tile-drop", { fromIndex, toIndex: this._index });
      }
    });
  }

  _mountVideoElement() {
    const slot = this.shadowRoot.getElementById("video-slot");
    if (!slot || !this._camera) return;

    slot.innerHTML = "";
    const cam = this._camera;
    const stateObj = this._hass?.states?.[cam.entity_id];
    const hasNativeStream =
      typeof customElements !== "undefined" && Boolean(customElements.get("ha-camera-stream"));

    if (cam.preview_image) {
      const img = document.createElement("img");
      img.src = cam.preview_image;
      img.alt = cam.name || cam.entity_id;
      slot.appendChild(img);
      return;
    }

    if (cam.stream_mode !== "snapshot" && hasNativeStream && stateObj) {
      const streamEl = document.createElement("ha-camera-stream");
      streamEl.hass = this._hass;
      streamEl.stateObj = stateObj;
      streamEl.controls = false;
      streamEl.muted = this._muted;
      slot.appendChild(streamEl);
      return;
    }

    if (stateObj) {
      const img = document.createElement("img");
      const updateImg = () => {
        const current = this._hass?.states?.[cam.entity_id];
        const pic = current?.attributes?.entity_picture;
        if (pic) {
          img.src = `${pic}${pic.includes("?") ? "&" : "?"}_vd=${Date.now()}`;
        }
      };
      img.alt = cam.name || cam.entity_id;
      updateImg();
      slot.appendChild(img);
      const intervalMs = Math.max(1000, (cam.refresh_interval || 3) * 1000);
      this._snapshotTimer = setInterval(updateImg, intervalMs);
      return;
    }

    slot.innerHTML = `
      <div class="vd-placeholder">
        ${renderIcon("mdi:cctv", 32)}
        <span>Câmera não encontrada:<br><code>${escapeHtml(cam.entity_id)}</code></span>
      </div>
    `;
  }

  _syncState() {
    if (!this._camera || !this.shadowRoot.innerHTML) return;
    const cam = this._camera;
    const stateObj = this._hass?.states?.[cam.entity_id];

    // Keep native <ha-camera-stream> synced without recreating it
    const streamEl = this.shadowRoot.querySelector("ha-camera-stream");
    if (streamEl && stateObj) {
      streamEl.hass = this._hass;
      streamEl.stateObj = stateObj;
      streamEl.muted = this._muted;
    } else if (!streamEl && stateObj && cam.stream_mode !== "snapshot" && !cam.preview_image) {
      if (typeof customElements !== "undefined" && customElements.get("ha-camera-stream")) {
        this._mountVideoElement();
      }
    }

    this._syncControlsAndMeta();
  }

  _syncControlsAndMeta() {
    if (!this._camera || !this.shadowRoot.innerHTML) return;
    const cam = this._camera;
    const stateObj = this._hass?.states?.[cam.entity_id];
    const displayName =
      cam.name || stateObj?.attributes?.friendly_name || cam.entity_id || "Câmera";

    const nameEl = this.shadowRoot.getElementById("cam-name");
    if (nameEl) nameEl.textContent = displayName;

    const badgeWrap = this.shadowRoot.getElementById("status-badge-wrap");
    if (badgeWrap) {
      if (cam.show_status_badge === false) {
        badgeWrap.innerHTML = "";
      } else {
        const rawState = String(stateObj?.state || "idle").toLowerCase();
        const isRec = rawState === "recording";
        const isOff = rawState === "unavailable" || rawState === "unknown";
        const label = isRec
          ? "REC"
          : isOff
          ? "OFFLINE"
          : cam.stream_mode === "snapshot"
          ? "SNAP"
          : "LIVE";
        badgeWrap.innerHTML = `
          <span class="vd-badge">
            <span class="vd-dot ${isRec ? "recording" : isOff ? "offline" : ""}"></span>
            <span>${label}</span>
          </span>
        `;
      }
    }

    this._syncEditBar();
    this._renderButtons();
    this._renderPtz();
  }

  _syncEditBar() {
    const bar = this.shadowRoot.getElementById("edit-bar");
    if (!bar || !this._camera) return;
    bar.style.display = this._editMode ? "flex" : "none";
    if (!this._editMode) return;

    const sizeLabel = this._camera.size || "1x1";
    bar.innerHTML = `
      <div class="vd-edit-group">
        <span class="vd-edit-btn" title="Arraste para mover" style="cursor:grab;">
          ${renderIcon("mdi:drag", 14)}
        </span>
        <button class="vd-edit-btn" id="ed-prev" title="Mover para trás" ${
          this._index <= 0 ? "disabled style='opacity:0.35;cursor:default'" : ""
        }>${renderIcon("mdi:chevron-left", 15)}</button>
        <button class="vd-edit-btn" id="ed-next" title="Mover para frente" ${
          this._index >= this._total - 1
            ? "disabled style='opacity:0.35;cursor:default'"
            : ""
        }>${renderIcon("mdi:chevron-right", 15)}</button>
        <button class="vd-edit-btn" id="ed-size" title="Alterar tamanho (1x1, 2x1, 2x2)">
          ${renderIcon("mdi:resize", 13)} ${escapeHtml(sizeLabel)}
        </button>
      </div>
      <div class="vd-edit-group">
        <button class="vd-edit-btn" id="ed-config" title="Configurar câmera e botões">
          ${renderIcon("mdi:cog", 14)} Editar
        </button>
        <button class="vd-edit-btn danger" id="ed-del" title="Remover câmera">
          ${renderIcon("mdi:delete", 14)}
        </button>
      </div>
    `;

    bar.querySelector("#ed-prev")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-move", { direction: -1 });
    });
    bar.querySelector("#ed-next")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-move", { direction: 1 });
    });
    bar.querySelector("#ed-size")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-resize");
    });
    bar.querySelector("#ed-config")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-edit");
    });
    bar.querySelector("#ed-del")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-delete");
    });
  }

  _renderButtons() {
    const row = this.shadowRoot.getElementById("buttons-row");
    if (!row || !this._camera) return;

    const buttons = Array.isArray(this._camera.buttons) ? this._camera.buttons : [];
    if (buttons.length === 0) {
      row.innerHTML = `
        <div class="vd-empty-dock">
          <span>Nenhum botão configurado abaixo da câmera</span>
          <button class="vd-edit-btn" id="btn-add-quick">
            ${renderIcon("mdi:plus", 14)} Adicionar Botão
          </button>
        </div>
      `;
      row.querySelector("#btn-add-quick")?.addEventListener("click", () => {
        this._emit("tile-edit");
      });
      return;
    }

    row.innerHTML =
      buttons
        .map((btn, idx) => {
          const stateObj = btn.entity_id ? this._hass?.states?.[btn.entity_id] : null;
          const active =
            btn.action_type === "ptz-toggle" ? this._ptzOpen : isEntityActive(stateObj);
          const accent = getEntityAccent(btn.entity_id, stateObj, btn.color);
          const showDot = Boolean(btn.entity_id);
          return `
            <button
              class="vd-ctrl-btn ${active ? `is-active accent-${escapeHtml(accent)}` : ""}"
              data-btn-index="${idx}"
              title="${escapeHtml(btn.label)}"
            >
              ${showDot ? '<span class="vd-btn-dot"></span>' : ""}
              ${renderIcon(btn.icon, 19)}
              <span class="vd-ctrl-label">${escapeHtml(btn.label)}</span>
            </button>
          `;
        })
        .join("") +
      (this._editMode
        ? `<button class="vd-ctrl-btn is-add-btn" id="btn-add-inline" title="Adicionar botão (Luz, Interruptor, Portão…)">
            ${renderIcon("mdi:plus", 18)}
            <span class="vd-ctrl-label">Botão</span>
          </button>`
        : "");

    row.querySelector("#btn-add-inline")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._emit("tile-edit");
    });

    row.querySelectorAll("[data-btn-index]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(el.getAttribute("data-btn-index"));
        const btn = buttons[idx];
        if (!btn) return;
        executeButtonAction(this._hass, this._camera, btn, {
          onTogglePtz: () => {
            this._ptzOpen = !this._ptzOpen;
            this._renderButtons();
            this._renderPtz();
          },
          onFullscreen: () => this._emit("tile-fullscreen"),
          onMoreInfo: (entityId) => this._emit("tile-more-info", { entityId }),
          onNotify: (message) => this._emit("tile-notify", { message }),
        });
      });
    });
  }

  _renderPtz() {
    const container = this.shadowRoot.getElementById("ptz-container");
    if (!container || !this._camera) return;

    const ptz = this._camera.ptz || {};
    const shouldShow = ptz.enabled && (ptz.show_inline || this._ptzOpen);
    if (!shouldShow) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = `
      <div class="vd-ptz-dock">
        <div class="vd-ptz-dpad">
          <div></div>
          <button class="vd-ptz-btn" data-ptz="up" title="Mover para Cima">${renderIcon("mdi:chevron-up", 18)}</button>
          <div></div>
          <button class="vd-ptz-btn" data-ptz="left" title="Mover para Esquerda">${renderIcon("mdi:chevron-left", 18)}</button>
          <button class="vd-ptz-btn" data-ptz="home" title="Posição Inicial">${renderIcon("mdi:home", 15)}</button>
          <button class="vd-ptz-btn" data-ptz="right" title="Mover para Direita">${renderIcon("mdi:chevron-right", 18)}</button>
          <div></div>
          <button class="vd-ptz-btn" data-ptz="down" title="Mover para Baixo">${renderIcon("mdi:chevron-down", 18)}</button>
          <div></div>
        </div>

        <div class="vd-ptz-meta">
          <div><strong>Controle PTZ</strong></div>
          <div>${ptz.mode === "entities" ? "Entidades" : "ONVIF"}</div>
        </div>

        <div class="vd-ptz-zoom">
          <button class="vd-ptz-btn" data-ptz="zoom_in" title="Aproximar Zoom">${renderIcon("mdi:plus", 17)}</button>
          <button class="vd-ptz-btn" data-ptz="zoom_out" title="Afastar Zoom">${renderIcon("mdi:minus", 17)}</button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-ptz]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dir = btn.getAttribute("data-ptz");
        executePtz(this._hass, this._camera, dir, (message) =>
          this._emit("tile-notify", { message })
        );
      });
    });
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("vision-dock-camera-tile")
) {
  customElements.define("vision-dock-camera-tile", VisionDockCameraTile);
}
