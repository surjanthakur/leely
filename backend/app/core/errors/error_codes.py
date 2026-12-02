from enum import Enum

from backend.app.core.errors.exceptions import LeelyBaseException


class LeelyErrorCodes(Enum):
    """
    Each member is a tuple of (error_code_string, http_status_code_int).

    The [error_code_string] is a stable, machine-readable identifier that API
    consumers can match on. The http_status_code_int is the default HTTP status to
    return.
    """

    # --------------------------------------------------------------------------
    # Authentication (401)
    # --------------------------------------------------------------------------
    UNAUTHENTICATED = ("UNAUTHENTICATED", 401)
    INVALID_TOKEN = ("INVALID_TOKEN", 401)
    TOKEN_EXPIRED = ("TOKEN_EXPIRED", 401)
    CSRF_FAILURE = ("CSRF_FAILURE", 403)
    SESSION_EXPIRED = ("SESSION_EXPIRED", 403)
    SESSION_TERMINATED = ("SESSION_TERMINATED", 403)
    SESSION_UNRECOGNIZED = ("SESSION_UNRECOGNIZED", 403)

    # --------------------------------------------------------------------------
    # Authorization (403)
    # --------------------------------------------------------------------------
    UNAUTHORIZED = ("UNAUTHORIZED", 403)
    INSUFFICIENT_PERMISSIONS = ("INSUFFICIENT_PERMISSIONS", 403)

    # --------------------------------------------------------------------------
    # Validation / Bad Request (400)
    # --------------------------------------------------------------------------
    BAD_REQUEST = ("BAD_REQUEST", 400)
    VALIDATION_ERROR = ("VALIDATION_ERROR", 400)
    INVALID_INPUT = ("INVALID_INPUT", 400)
    MISSING_REQUIRED_FIELD = ("MISSING_REQUIRED_FIELD", 400)
    QUERY_REJECTED = ("QUERY_REJECTED", 400)

    # --------------------------------------------------------------------------
    # Not Found (404)
    # --------------------------------------------------------------------------
    NOT_FOUND = ("NOT_FOUND", 404)
    CONNECTOR_NOT_FOUND = ("CONNECTOR_NOT_FOUND", 404)
    CREDENTIAL_NOT_FOUND = ("CREDENTIAL_NOT_FOUND", 404)
    SESSION_NOT_FOUND = ("SESSION_NOT_FOUND", 404)
    USER_NOT_FOUND = ("USER_NOT_FOUND", 404)

    # --------------------------------------------------------------------------
    # Conflict (409)
    # --------------------------------------------------------------------------
    CONFLICT = ("CONFLICT", 409)
    DUPLICATE_RESOURCE = ("DUPLICATE_RESOURCE", 409)

    # --------------------------------------------------------------------------
    # Rate Limiting / Quotas (429 / 402)
    # --------------------------------------------------------------------------
    RATE_LIMITED = ("RATE_LIMITED", 429)
    TIMEOUT_ERROR = ("API_TIMEOUT_ERROR" , 408)

    # --------------------------------------------------------------------------
    # Connector / Credential Errors (400-range)
    # --------------------------------------------------------------------------
    CONNECTOR_VALIDATION_FAILED = ("CONNECTOR_VALIDATION_FAILED", 400)
    CREDENTIAL_INVALID = ("CREDENTIAL_INVALID", 400)
    CREDENTIAL_EXPIRED = ("CREDENTIAL_EXPIRED", 401)

    # --------------------------------------------------------------------------
    # Server Errors (5xx)
    # --------------------------------------------------------------------------
    INTERNAL_ERROR = ("INTERNAL_ERROR", 500)
    SERVICE_UNAVAILABLE = ("SERVICE_UNAVAILABLE", 503)
    LLM_PROVIDER_ERROR = ("LLM_PROVIDER_ERROR", 502)

    def __init__(self, error_code: str, http_status_code: int) -> None:
        self.error_code = error_code
        self.http_status_code = http_status_code

    @classmethod
    def standardaized_status_code(cls, http_status_code: int) -> "LeelyErrorCodes":
        """return a standardaized application error code contain (error_code:str = INTERNAL_ERROR , http_status_code:int = 500)"""
        get_status = _CODE_FOR_STATUS.get(http_status_code)
        if get_status is not None:
            return get_status
        return cls.INTERNAL_ERROR if http_status_code >= 500 else cls.BAD_REQUEST

    @classmethod
    def standardaized_error_code(cls, code: str) -> "LeelyBaseException":
        """each member is a tuple in class (error_code:str , http_status_code:int).\n
        them member who's string code is 'code:str'\n
        return INTERNAL_ERROR when none matches"""
        for member_tuple in cls:
            if member_tuple.error_code == code:
                return member_tuple
            return cls.INTERNAL_ERROR


    def structure_detail(self, detail: str | None = None) -> dict[str, str]:
        """Build a structured error detail dict.

        Returns a dict like:
            {"status_code":401 , "error_code": "UNAUTHENTICATED", "detail": "Token expired"}

        If no message is supplied, the error code itself is used as the detail.
        """
        return {
            "status_code": self.http_status_code,
            "error_code": self.error_code,
            "detail": detail or self.error_code,
        }


_CODE_FOR_STATUS: dict[int, LeelyErrorCodes] = {
    400: LeelyErrorCodes.BAD_REQUEST,
    401: LeelyErrorCodes.UNAUTHENTICATED,
    403: LeelyErrorCodes.UNAUTHORIZED,
    404: LeelyErrorCodes.NOT_FOUND,
    409: LeelyErrorCodes.CONFLICT,
    422: LeelyErrorCodes.VALIDATION_ERROR,
    429: LeelyErrorCodes.RATE_LIMITED,
    500: LeelyErrorCodes.INTERNAL_ERROR,
    503: LeelyErrorCodes.SERVICE_UNAVAILABLE,
}
