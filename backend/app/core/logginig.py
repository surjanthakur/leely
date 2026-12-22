
import logging
import logging.config

import sentry_sdk
from sentry_sdk.integrations.logging import LoggingIntegration

from .settings import project_env_settings


def setup_sentry() -> None:
    """Initialize Sentry for production error and log monitoring."""

    environment = project_env_settings.APP_ENVIRONMENT.lower()

    if environment != "production":
        return

    dsn = project_env_settings.PRODUCTION_SENTRY_URL

    if not dsn:
        logging.warning("Sentry DSN is not configured.")
        return

    sentry_logging = LoggingIntegration(
        level=logging.INFO,
        event_level=logging.ERROR,
    )

    sentry_sdk.init(
        dsn=dsn,
        environment=environment,
        release=f"{project_env_settings.APP_NAME}@{project_env_settings.VERSION}",
        integrations=[sentry_logging],
        traces_sample_rate=0.1,
        send_default_pii=False,
    )


def setup_logging() -> None:
    """Configure application logging for development and production."""

    environment = project_env_settings.APP_ENVIRONMENT.lower()
    log_level = (project_env_settings.LOG_LEVEL or "INFO").upper()

    handlers = {
        "console": {
            "class": "logging.StreamHandler",
            "formatter": "default",
            "stream": "ext://sys.stdout",
        }
    }

    # File logging is only enabled during local development.
    if environment == "development":
        handlers["file"] = {
            "class": "logging.FileHandler",
            "filename": "app.log",
            "formatter": "default",
            "encoding": "utf-8",
            "mode": "a",
        }

    handler_names = list(handlers.keys())

    logging.config.dictConfig(
        {
            "version": 1,
            "disable_existing_loggers": False,
            "formatters": {
                "default": {
                    "format": (
                        "%(asctime)s | %(levelname)s | "
                        "%(name)s | %(message)s"
                    ),
                    "datefmt": "%Y-%m-%d %H:%M:%S",
                }
            },
            "handlers": handlers,
            "loggers": {
                "app": {
                    "handlers": handler_names,
                    "level": log_level,
                    "propagate": False,
                }
            },
            "root": {
                "level": log_level,
                "handlers": handler_names,
            },
        }
    )

    setup_sentry()


def get_logger(name: str) -> logging.Logger:
    return logging.getLogger(name)
