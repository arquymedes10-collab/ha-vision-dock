"""Persistent storage manager for Vision Dock layout and camera controls."""

from __future__ import annotations

from copy import deepcopy
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    DEFAULT_COLUMNS,
    STORAGE_KEY,
    STORAGE_VERSION,
    VALID_ASPECT_RATIOS,
    VALID_SIZES,
    VALID_STREAM_MODES,
)


def _default_button(btn: dict[str, Any]) -> dict[str, Any]:
    """Normalize a single bottom control button definition."""
    return {
        "id": str(btn.get("id") or ""),
        "label": str(btn.get("label") or "Ação"),
        "icon": str(btn.get("icon") or "mdi:gesture-tap-button"),
        "action_type": str(btn.get("action_type") or "toggle"),
        "entity_id": str(btn.get("entity_id") or ""),
        "service": str(btn.get("service") or ""),
        "service_data": btn.get("service_data")
        if isinstance(btn.get("service_data"), dict)
        else {},
        "color": str(btn.get("color") or "auto"),
        "confirm": bool(btn.get("confirm", False)),
    }


def _default_ptz(ptz: dict[str, Any] | None) -> dict[str, Any]:
    """Normalize PTZ configuration for a camera."""
    raw = ptz if isinstance(ptz, dict) else {}
    entities = raw.get("entities") if isinstance(raw.get("entities"), dict) else {}
    return {
        "enabled": bool(raw.get("enabled", False)),
        "mode": str(raw.get("mode") or "onvif"),
        "show_inline": bool(raw.get("show_inline", False)),
        "onvif_speed": float(raw.get("onvif_speed", 0.5)),
        "onvif_distance": float(raw.get("onvif_distance", 0.3)),
        "entities": {
            "up": str(entities.get("up") or ""),
            "down": str(entities.get("down") or ""),
            "left": str(entities.get("left") or ""),
            "right": str(entities.get("right") or ""),
            "zoom_in": str(entities.get("zoom_in") or ""),
            "zoom_out": str(entities.get("zoom_out") or ""),
            "home": str(entities.get("home") or ""),
        },
    }


def _normalize_camera(cam: dict[str, Any], index: int) -> dict[str, Any]:
    """Normalize a camera card configuration."""
    size = str(cam.get("size") or "1x1")
    if size not in VALID_SIZES:
        size = "1x1"

    stream_mode = str(cam.get("stream_mode") or "live")
    if stream_mode not in VALID_STREAM_MODES:
        stream_mode = "live"

    aspect_ratio = str(cam.get("aspect_ratio") or "16:9")
    if aspect_ratio not in VALID_ASPECT_RATIOS:
        aspect_ratio = "16:9"

    raw_buttons = cam.get("buttons")
    buttons = (
        [_default_button(b) for b in raw_buttons if isinstance(b, dict)]
        if isinstance(raw_buttons, list)
        else []
    )

    return {
        "id": str(cam.get("id") or f"cam_{index}_{cam.get('entity_id', 'unknown')}"),
        "entity_id": str(cam.get("entity_id") or ""),
        "name": str(cam.get("name") or ""),
        "group": str(cam.get("group") or "Geral"),
        "size": size,
        "stream_mode": stream_mode,
        "aspect_ratio": aspect_ratio,
        "refresh_interval": max(1, min(60, int(cam.get("refresh_interval", 3)))),
        "muted": bool(cam.get("muted", True)),
        "favorite": bool(cam.get("favorite", False)),
        "show_status_badge": bool(cam.get("show_status_badge", True)),
        "show_quick_snapshot": bool(cam.get("show_quick_snapshot", True)),
        "show_quick_fullscreen": bool(cam.get("show_quick_fullscreen", True)),
        "ptz": _default_ptz(cam.get("ptz")),
        "buttons": buttons,
    }


def _default_config(columns: int = DEFAULT_COLUMNS) -> dict[str, Any]:
    """Build an empty default dashboard configuration."""
    return {
        "title": "Central de Câmeras",
        "columns": max(1, min(6, int(columns))),
        "compact_headers": False,
        "show_offline": True,
        "cameras": [],
    }


class VisionDockStore:
    """Wrapper around Home Assistant Store for Vision Dock configuration."""

    def __init__(self, hass: HomeAssistant, default_columns: int = DEFAULT_COLUMNS) -> None:
        self._hass = hass
        self._default_columns = default_columns
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._data: dict[str, Any] | None = None

    async def async_load(self) -> dict[str, Any]:
        """Load persisted configuration or initialize from discovered cameras."""
        if self._data is not None:
            return deepcopy(self._data)

        loaded = await self._store.async_load()
        if isinstance(loaded, dict):
            self._data = self._normalize_config(loaded)
        else:
            self._data = self._build_initial_config()
            await self._store.async_save(self._data)

        return deepcopy(self._data)

    async def async_save(self, payload: dict[str, Any]) -> dict[str, Any]:
        """Validate, normalize, and persist configuration."""
        normalized = self._normalize_config(payload)
        self._data = normalized
        await self._store.async_save(normalized)
        return deepcopy(normalized)

    async def async_reset(self) -> dict[str, Any]:
        """Reset configuration to auto-discovered defaults."""
        self._data = self._build_initial_config()
        await self._store.async_save(self._data)
        return deepcopy(self._data)

    def _normalize_config(self, raw: dict[str, Any]) -> dict[str, Any]:
        """Normalize incoming configuration payload."""
        columns = raw.get("columns", self._default_columns)
        try:
            columns_int = max(1, min(6, int(columns)))
        except (TypeError, ValueError):
            columns_int = self._default_columns

        raw_cameras = raw.get("cameras")
        cameras = (
            [
                _normalize_camera(cam, idx)
                for idx, cam in enumerate(raw_cameras)
                if isinstance(cam, dict) and cam.get("entity_id")
            ]
            if isinstance(raw_cameras, list)
            else []
        )

        return {
            "title": str(raw.get("title") or "Central de Câmeras"),
            "columns": columns_int,
            "compact_headers": bool(raw.get("compact_headers", False)),
            "show_offline": bool(raw.get("show_offline", True)),
            "cameras": cameras,
        }

    def _build_initial_config(self) -> dict[str, Any]:
        """Seed initial layout with all discovered camera.* entities in HA."""
        config = _default_config(self._default_columns)
        camera_states = sorted(
            self._hass.states.async_all("camera"),
            key=lambda st: (st.attributes.get("friendly_name") or st.entity_id).lower(),
        )

        for idx, state in enumerate(camera_states):
            friendly = state.attributes.get("friendly_name") or state.entity_id
            config["cameras"].append(
                _normalize_camera(
                    {
                        "id": f"cam_{idx}_{state.entity_id.replace('.', '_')}",
                        "entity_id": state.entity_id,
                        "name": friendly,
                        "group": "Todas",
                        "size": "2x1" if idx == 0 and len(camera_states) > 2 else "1x1",
                        "stream_mode": "live",
                        "aspect_ratio": "16:9",
                        "buttons": [
                            {
                                "id": f"btn_snap_{idx}",
                                "label": "Foto",
                                "icon": "mdi:camera",
                                "action_type": "snapshot",
                            },
                            {
                                "id": f"btn_full_{idx}",
                                "label": "Ampliar",
                                "icon": "mdi:fullscreen",
                                "action_type": "fullscreen",
                            },
                        ],
                    },
                    idx,
                )
            )
        return config
