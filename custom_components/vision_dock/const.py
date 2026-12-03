"""Constants for the Vision Dock integration."""

DOMAIN = "vision_dock"
VERSION = "1.1.0"

STORAGE_KEY = f"{DOMAIN}.config"
STORAGE_VERSION = 1

STATIC_URL_PATH = f"/{DOMAIN}_static"

CONF_SIDEBAR_TITLE = "sidebar_title"
CONF_SIDEBAR_ICON = "sidebar_icon"
CONF_REQUIRE_ADMIN = "require_admin"
CONF_DEFAULT_COLUMNS = "default_columns"

DEFAULT_SIDEBAR_TITLE = "Câmeras"
DEFAULT_SIDEBAR_ICON = "mdi:cctv"
DEFAULT_REQUIRE_ADMIN = False
DEFAULT_COLUMNS = 3

VALID_SIZES = ("1x1", "2x1", "2x2")
VALID_STREAM_MODES = ("live", "snapshot")
VALID_ASPECT_RATIOS = ("16:9", "4:3", "auto")
