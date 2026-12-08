import asyncio
import json
import logging
from typing import Any

import httpx

from ..core import TavilySearchApiProvider
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import (
    ParsedQueriesResponse,
    SearchQueryRequest,
)

logger = logging.getLogger(__name__)


def llm_queries_parser(req_data: str) -> ParsedQueriesResponse:
    try:
        parsed_queries = json.loads(req_data)
        logger.info(
            msg=f"parsed json structured queries: {ParsedQueriesResponse(queries=parsed_queries)}"
        )
        return ParsedQueriesResponse(queries=parsed_queries)
    except ValueError:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.INVALID_INPUT,
            detail="the JSON object must be str, bytes or bytearray,",
        )


async def executes_queries_parallely(
    optimized_queries: list[str],
    tavily_search_api: TavilySearchApiProvider,
    search_query_req: SearchQueryRequest,
) -> list[Any, BaseException | None]:

    all_queries_resources = await asyncio.gather(
        *[
            tavily_search_api.get_resources(query, search_query_req)
            for query in optimized_queries
        ],
        return_exceptions=True,
    )
    for query_results in all_queries_resources:
        if not isinstance(query_results, BaseException):
            continue

        logger.error("tavily query failed: %r", query_results, exc_info=query_results)

        if isinstance(query_results, asyncio.CancelledError):
            raise query_results

        if isinstance(query_results, (TimeoutError, httpx.TimeoutException)):
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.TIMEOUT_ERROR,
                detail="tavily search api timeout error.",
                extra={"error": repr(query_results)},
            )

        if isinstance(
            query_results, (ConnectionError, httpx.ConnectError, httpx.NetworkError)
        ):
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.SERVICE_UNAVAILABLE,
                detail="tavily api connection error",
                extra={"error": repr(query_results)},
            )

        if isinstance(query_results, httpx.HTTPStatusError):
            status = query_results.response.status_code
            if status == 422:
                raise LeelyBaseError(
                    error_codes=LeelyErrorCodes.standardaized_status_code(422),
                    detail=query_results.response.text,
                    extra={"error": repr(query_results)},
                )
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.SERVICE_UNAVAILABLE,
                status_code_override=status,
                detail=f"tavily returned: {status}",
                extra={"error": repr(query_results)},
            )

        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.INTERNAL_ERROR,
            detail="unexpected error while running coroutine func.",
            extra={"error": repr(query_results)},
        )

    return all_queries_resources
