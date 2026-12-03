import asyncio
import json

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import SearchRequest, SearchResponse


async def parallel_query_execution(
    optimized_queies: list[str],
    tavily_search_api: TavilySearchApiProvider,
    req_data: SearchRequest,
):

    task = [
        await tavily_search_api.get_resources(query, **req_data)
        for query in optimized_queies
    ]
    results = await asyncio.gather(
        *task,
        return_exceptions=True,
    )
    return results


async def search_resources_service(req_data: SearchRequest) -> list[SearchResponse]:
    if not req_data.user_query:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.VALIDATION_ERROR, detail="invalid input field."
        )

    llm = LlmModelProvider(
        api_key=project_env_settings.GROQ_API_KEY,
        model_name=project_env_settings.MODEL_NAME,
        temperature=project_env_settings.LLM_TEMPERATURE,
        system_prompt="",
    )

    response = await llm.get_llm_response(req_data.user_query)
    if not response:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.QUERY_REJECTED, detail="can't get llm response"
        )

    optimized_queries: list[str] = json.loads(response)
    tavily_api = TavilySearchApiProvider(api_key=project_env_settings.TRAVILY_API_KEY)

    resources = await parallel_query_execution(optimized_queries, tavily_api, req_data)
    return resources
