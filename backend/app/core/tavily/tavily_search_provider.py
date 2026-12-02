from tavily import AsyncTavilyClient

from ...schema import SearchRequest
from ..settings import settings

tavily_client = AsyncTavilyClient(api_key=settings.TRAVILY_API_KEY)


EXCLUDED_DOMAINS = [
    "youtube.com",
    "instagram.com",
    "tiktok.com",
]


class TavilySearchApiProvider:
    """### tavily search api provider to fetch resources based on certain requirements\n
    params: api_key:tavily search api key
    """

    def __init__(self, api_key: str) -> None:
        pass

    async def get_resources(req_data: SearchRequest):
        result = await tavily_client.search(
            query=req_data.user_query,
            search_depth=req_data.search_depth,
            max_results=req_data.max_results,
            include_domains=req_data.include_domains,
            include_domains_mode="prefer",
            exclude_domains=EXCLUDED_DOMAINS,
            include_published_date=True,
            include_raw_content=False,
            language="en",
        )
        return result
