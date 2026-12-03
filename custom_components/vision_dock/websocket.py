"""WebSocket API handlers for Vision Dock."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .store import VisionDockStore


def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register Vision Dock WebSocket API commands once."""
    if hass.data.get(DOMAIN, {}).get("ws_registered"):
        return

    websocket_api.async_register_command(hass, ws_get_config)
    websocket_api.async_register_command(hass, ws_save_config)
    websocket_api.async_register_command(hass, ws_reset_config)
    hass.data.setdefault(DOMAIN, {})["ws_registered"] = True


def _get_store(hass: HomeAssistant) -> VisionDockStore | None:
    """Return the active VisionDockStore instance."""
    return hass.data.get(DOMAIN, {}).get("store")


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/get_config",
    }
)
@websocket_api.async_response
async def ws_get_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the persisted dashboard layout and camera configuration."""
    store = _get_store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Vision Dock store is not ready")
        return

    config = await store.async_load()
    connection.send_result(msg["id"], {"config": config})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save_config",
        vol.Required("config"): dict,
    }
)
@websocket_api.async_response
async def ws_save_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Persist an updated dashboard layout and camera configuration."""
    store = _get_store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Vision Dock store is not ready")
        return

    saved = await store.async_save(msg["config"])
    hass.bus.async_fire(f"{DOMAIN}_config_updated", {"config": saved})
    connection.send_result(msg["id"], {"config": saved})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/reset_config",
    }
)
@websocket_api.async_response
async def ws_reset_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Reset the dashboard layout to auto-discovered cameras."""
    store = _get_store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Vision Dock store is not ready")
        return

    config = await store.async_reset()
    hass.bus.async_fire(f"{DOMAIN}_config_updated", {"config": config})
    connection.send_result(msg["id"], {"config": config})
