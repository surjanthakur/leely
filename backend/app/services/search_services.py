import asyncio
import json
import logging
from typing import Any

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import (
    ParsedQueriesResponse ,
    SearchQueryRequest,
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
    optimized_queries:list[str],
    tavily_search_api: TavilySearchApiProvider,
    original_query:str
) -> list[Any, BaseException | None]:

    fetched_reosurces = await asyncio.gather(
        *[
            tavily_search_api.get_resources(query, req_data)
            for query in optimized_queries.queries
        ],
        return_exceptions=True,
    )
    logger.info(
        msg="got asyncio.gather() parallel query execution of awaitable coroutine func's results from tavily search api",
    )
    return fetched_reosurces


def _sort_resources(resources: list[list[dict]]) -> SortedResourcesResposne:

async def search_resources_service(req_data: SearchRequest) -> Any:

    llm = LlmModelProvider(
        api_key=project_env_settings.GROQ_API_KEY,
        model_name=project_env_settings.MODEL_NAME,
        temperature=project_env_settings.LLM_TEMPERATURE,
    )

    llm_response = await llm.get_llm_response(req_data.user_query)

    if not llm_response or llm_response is None:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.QUERY_REJECTED, detail="can't get llm response"
        )

    logger.info(
        msg=f"llm generated response for original query:{req_data.user_query} is => {llm_response}"
    )

    parsed_queries = _llm_queries_parser(llm_response)

    tavily_search_api = TavilySearchApiProvider(
        api_key=project_env_settings.TRAVILY_API_KEY
    )

    results = await _executes_queries_parallely(
        parsed_queries, tavily_search_api, req_data
    )

    sorted_resources = _sort_resources(results)

    return sorted_resources
