from enum import Enum


class LeelyErrorCodes(Enum):
    """
    Each member is a tuple of (error_code_string, http_status_code_int).

    The [error_code_string] is a stable, machine-readable identifier that API
    consumers can match on. The http_status_code_int is the default HTTP status to
    return.
    """
