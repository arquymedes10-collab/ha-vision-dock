"""The Vision Dock integration for Home Assistant."""

from __future__ import annotations

import logging

from homeassistant.components import frontend, panel_custom
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import (
    CONF_DEFAULT_COLUMNS,
    CONF_REQUIRE_ADMIN,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    DEFAULT_COLUMNS,
    DEFAULT_REQUIRE_ADMIN,
    DEFAULT_SIDEBAR_ICON,
    DEFAULT_SIDEBAR_TITLE,
    DOMAIN,
    STATIC_URL_PATH,
    VERSION,
)
from .store import VisionDockStore
from .websocket import async_register_websocket_commands

_LOGGER = logging.getLogger(__name__)


async def _async_register_static_assets(hass: HomeAssistant) -> None:
    """Register static frontend directory and Lovelace custom card JS once."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get("static_registered"):
        return

    frontend_path = hass.config.path(f"custom_components/{DOMAIN}/frontend")

    try:
        from homeassistant.components.http import StaticPathConfig

        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL_PATH, frontend_path, cache_headers=False)]
        )
    except ImportError:
        hass.http.register_static_path(STATIC_URL_PATH, frontend_path, cache_headers=False)

    frontend.add_extra_js_url(
        hass, f"{STATIC_URL_PATH}/vision-dock-card.js?v={VERSION}"
    )
    domain_data["static_registered"] = True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Vision Dock from a config entry."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    settings = {**entry.data, **entry.options}

    default_columns = int(settings.get(CONF_DEFAULT_COLUMNS, DEFAULT_COLUMNS))
    store = VisionDockStore(hass, default_columns=default_columns)
    await store.async_load()
    domain_data["store"] = store

    await _async_register_static_assets(hass)
    async_register_websocket_commands(hass)

    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="vision-dock-panel",
        frontend_url_path=DOMAIN,
        sidebar_title=settings.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
        sidebar_icon=settings.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON),
        module_url=f"{STATIC_URL_PATH}/vision-dock-panel.js?v={VERSION}",
        embed_iframe=False,
        require_admin=bool(settings.get(CONF_REQUIRE_ADMIN, DEFAULT_REQUIRE_ADMIN)),
        config={"entry_id": entry.entry_id, "version": VERSION},
    )

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    _LOGGER.info("Vision Dock panel and custom card registered successfully")
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload Vision Dock when integration options are updated."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a Vision Dock config entry."""
    frontend.async_remove_panel(hass, DOMAIN)
    domain_data = hass.data.get(DOMAIN)
    if domain_data is not None:
        domain_data.pop("store", None)
    return True
