import asyncio
import json
import logging
from typing import Any

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import ParsedQueriesValidation, SearchRequest

logger = logging.getLogger(__name__)


def _json_queries_parser(req_data: str) -> ParsedQueriesValidation:
    try:
        parsed_queries = json.loads(req_data)
        logger.log(
            level="INFO",
            msg="parsed json structured queries",
            exc_info={
                "structured_query_obj": ParsedQueriesValidation(queries=parsed_queries)
            },
        )
        return ParsedQueriesValidation(queries=parsed_queries)

    except ValueError:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.INVALID_INPUT,
            detail="the JSON object must be str, bytes or bytearray,",
        )


async def _parallel_queries_execution(
    optimized_queries: ParsedQueriesValidation,
    tavily_search_api: TavilySearchApiProvider,
    req_data: SearchRequest,
):

    results = await asyncio.gather(
        *[
            tavily_search_api.get_resources(query, req_data)
            for query in optimized_queries.queries
        ],
        return_exceptions=True,
    )
    return results


async def search_resources_service(req_data: SearchRequest) -> Any:

    llm = LlmModelProvider(
        api_key=project_env_settings.GROQ_API_KEY,
        model_name=project_env_settings.MODEL_NAME,
        temperature=project_env_settings.LLM_TEMPERATURE,
    )

    response = await llm.get_llm_response(req_data.user_query)

    if not response:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.QUERY_REJECTED, detail="can't get llm response"
        )

    parsed_queries = _json_queries_parser(response)

    tavily_search_api = TavilySearchApiProvider(
        api_key=project_env_settings.TRAVILY_API_KEY
    )

    results = await _parallel_queries_execution(
        parsed_queries, tavily_search_api, req_data
    )

    return results
