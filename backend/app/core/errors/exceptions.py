import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)


class LeelyBaseException(Exception):
    def __init__(self, status_code: int, error_code: str, message: str) -> None:
        resolved_detail = message or error_code
        super().__init__(resolved_detail)
        self.status_code = status_code
        self.error_code = error_code
        self.messagae = message


def _log_leely_error(exc: LeelyBaseException):
    detail = exc.messagae
    status_code = exc.status_code

    if status_code >= 500:
        logger.error("LeelyError %s: %s", exc.error_code, detail)
    elif status_code >= 400:
        logger.warning("LeelyError %s: %s", exc.error_code, detail)


def _leely_error_to_json_response(exc: LeelyBaseException) -> JSONResponse:
    detail = exc.messagae
    status_code = exc.status_code
    return JSONResponse(content=detail, status_code=status_code)


def register_onyx_exception_handlers(app: FastAPI) -> None:
    """Register a global handler that converts ``LeelyBaseException`` to JSON responses.

    Must be called *after* the app is created but *before* it starts serving.
    The handler logs at WARNING for 4xx and ERROR for 5xx.
    """

    @app.exception_handler(LeelyBaseException)
    async def _handle_onyx_error(
        request: Request,  # noqa: ARG001
        exc: LeelyBaseException,
    ) -> JSONResponse:
        _log_leely_error(exc)
        return _leely_error_to_json_response(exc)
