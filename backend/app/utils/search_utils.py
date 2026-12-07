import asyncio
import json
import logging
from typing import Any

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
        # Handle cancellation separately
        if isinstance(query_results, asyncio.CancelledError):
            raise query_results

        if isinstance(query_results, TimeoutError):
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.TIMEOUT_ERROR,
                detail="tavily search api timeout error.",
                extra={"error": query_results},
            )

        elif isinstance(query_results, ConnectionError):
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.SERVICE_UNAVAILABLE,
                detail="tavily api Connection error",
                extra={"error": query_results},
            )

        elif isinstance(query_results, BaseException):
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.INTERNAL_ERROR,
                detail="unexcepted error while running coroutine func object.",
                extra={"error": query_results},
            )

    return all_queries_resources
