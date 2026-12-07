import logging

from ..core import LlmModelProvider, TavilySearchApiProvider, project_env_settings
from ..schema import (
    ResourceResponse,
    SearchQueryRequest,
    SortedResoursesResponse,
)
from ..utils import executes_queries_parallely, llm_queries_parser

logger = logging.getLogger(__name__)


async def search_resources_service(
    search_query: SearchQueryRequest,
) -> SortedResoursesResponse:

    llm = LlmModelProvider(
        api_key=project_env_settings.GROQ_API_KEY,
        model_name=project_env_settings.MODEL_NAME,
        temperature=project_env_settings.LLM_TEMPERATURE,
    )

    llm_response = await llm.get_llm_response(search_query.query)

    parsed_queries = llm_queries_parser(llm_response)

    tavily_search = TavilySearchApiProvider(
        api_key=project_env_settings.TRAVILY_API_KEY
    )

    all_resources = await executes_queries_parallely(
        optimized_queries=parsed_queries,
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
