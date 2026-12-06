import asyncio
import json
import logging
from typing import Any

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import (
    ParsedQueriesValidation,
    ResourceValidation,
    SearchRequest,
    SortedResourcesResposne,
    UnsortedResourcesResponse,
)

logger = logging.getLogger(__name__)


def _llm_queries_parser(req_data: str) -> ParsedQueriesValidation:
    try:
        parsed_queries = json.loads(req_data)
        logger.info(
            msg=f"parsed json structured queries: {ParsedQueriesValidation(queries=parsed_queries)}"
        )
        return ParsedQueriesValidation(queries=parsed_queries)
    except ValueError:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.INVALID_INPUT,
            detail="the JSON object must be str, bytes or bytearray,",
        )


async def _executes_queries_parallely(
    optimized_queries: ParsedQueriesValidation,
    tavily_search_api: TavilySearchApiProvider,
    req_data: SearchRequest,
) -> UnsortedResourcesResponse:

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
    return UnsortedResourcesResponse(
        original_query=req_data.user_query,
        unsorted_resources=fetched_reosurces,
    )


async def _sort_resources(
    req_data: SearchRequest,
    unsorted_resources_Data: UnsortedResourcesResponse,
) -> SortedResourcesResposne:
    sorted_resources = []
    for resources_list in unsorted_resources_Data.unsorted_resources:
        for resource_dict in resources_list:
            resource = ResourceValidation(
                title=resource_dict.get("title"),
                website_link=resource_dict.get("url"),
                score=resource_dict.get("score"),
                content=resource_dict.get("content"),
                published_in=resource_dict.get("published_date"),
            )
            sorted_resources.append(resource)

    return SortedResourcesResposne(
        original_query=req_data.user_query,
        sorted_resources=resources_list,
    )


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

    sorted_resources = _sort_resources(req_data, results)

    return sorted_resources
