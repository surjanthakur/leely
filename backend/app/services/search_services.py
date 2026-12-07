import asyncio
import json
import logging
from typing import Any

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import (
    ParsedQueriesResponse,
    ResourceResponse,
    SearchQueryRequest,
    SortedResoursesResponse,
)

logger = logging.getLogger(__name__)


def _llm_queries_parser(req_data: str) -> ParsedQueriesResponse:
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


async def _executes_queries_parallely(
    optimized_queries: list[str],
    tavily_search_api: TavilySearchApiProvider,
    search_query_req: SearchQueryRequest,
) -> list[Any, BaseException | None]:

    all_queries_resources = await asyncio.gather(
        *[
            tavily_search_api.get_resources(llm_optm_query, search_query_req)
            for llm_optm_query in optimized_queries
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


async def search_resources_service(
    search_query: SearchQueryRequest,
) -> SortedResoursesResponse:

    llm = LlmModelProvider(
        api_key=project_env_settings.GROQ_API_KEY,
        model_name=project_env_settings.MODEL_NAME,
        temperature=project_env_settings.LLM_TEMPERATURE,
    )

    llm_response = await llm.get_llm_response(search_query.query)

    logger.info(
        msg=f"llm generated response for original query:'{search_query.query}' is => {llm_response}"
    )

    parsed_queries = _llm_queries_parser(llm_response)

    tavily_search = TavilySearchApiProvider(
        api_key=project_env_settings.TRAVILY_API_KEY
    )

    all_resources = await _executes_queries_parallely(
        optimized_queries=parsed_queries.queries,
        tavily_search_api=tavily_search,
        search_query_req=search_query,
    )

    sorted_resources: list[ResourceResponse] = []

    for query_results in all_resources:
        for item in query_results:
            resource = ResourceResponse(
                title=item["title"],
                link=item["url"],
                about=item["content"],
                score=item["score"],
                published_in="recent"
                if not item["published_date"]
                else item["published_date"],
            )
            logger.info(f"adding resource '{resource.title}' in sorted resources")
            sorted_resources.append(resource)
        logger.info("sorted resources by score.")
        sorted_resources.sort(key=lambda resource: resource.score or 0, reverse=True)
    return SortedResoursesResponse(resources=sorted_resources)
