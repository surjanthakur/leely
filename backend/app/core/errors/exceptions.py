import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from .error_codes import LeelyErrorCodes

logger = logging.getLogger(__name__)


class LeelyBaseError(Exception):
    def __init__(
        self,
        error_codes: LeelyErrorCodes,
        detail: str | None = None,
        status_code_override: int | None = None,
        extra: dict[str, object] | None = None,
        headers: dict[str, str] | None = None,
    ) -> None:

        resolved_detail = detail or error_codes.error_code
        super().__init__(resolved_detail)

        self.error_codes = error_codes
        self.detail = resolved_detail
        self._status_code_override = status_code_override
        self.extra = extra
        self.headers = headers

    @property
    def status_code(self) -> int:
        return self._status_code_override or self.error_codes.http_status_code


def _log_leely_error(exc: LeelyBaseError):
    detail = exc.detail
    status_code = exc.status_code

    if status_code >= 500:
        logger.error(
            "LeelyError %s: %s",
            exc.error_codes.error_code,
            detail,
            exc_info=exc.extra if exc.extra else {},
        )
    elif status_code >= 400:
        logger.warning(
            "LeelyError %s: %s",
            exc.error_codes.error_code,
            detail,
            exc_info=exc.extra if exc.extra else {},
        )


def _leely_error_to_json_response(exc: LeelyBaseError) -> JSONResponse:
    content = exc.error_codes.detail(exc.detail)
    if exc.extra:
        # extra first so the error_code/detail can't be overwritten.
        content = {**exc.extra, **content}
    return JSONResponse(
        status_code=exc.status_code,
        content=content,
        headers=exc.headers,
    )


def register_leely_exception_handlers(app: FastAPI) -> None:
    """Register a global handler that converts ``LeelyBaseException`` to JSON responses.

    Must be called *after* the app is created but *before* it starts serving.
    The handler logs at WARNING for 4xx and ERROR for 5xx.
    """

    @app.exception_handler(LeelyBaseError)
    async def _handle_leely_error(
        request: Request,  # noqa: ARG001
        exc: LeelyBaseError,
    ) -> JSONResponse:
        _log_leely_error(exc)
        return _leely_error_to_json_response(exc)
