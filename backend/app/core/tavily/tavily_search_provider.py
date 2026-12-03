from tavily import AsyncTavilyClient

from ...schema import SearchRequest, SearchResponse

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
        self._tavily_client = AsyncTavilyClient(api_key=api_key)

    async def get_resources(
        self,
        query: str,
        req_data: SearchRequest,
    ):
        results = await self._tavily_client.search(
            query=req_data.user_query if req_data.user_query else query,
            search_depth=req_data.search_depth,
            max_results=req_data.max_results,
            include_domains=req_data.include_domains,
            include_domains_mode="prefer",
            exclude_domains=EXCLUDED_DOMAINS,
            include_published_date=True,
            include_raw_content=False,
            language="en",
        )
        return SearchResponse(
            title=results.get("results").get("title"),
            website_link=results.get("results").get("url"),
            score=results.get("results").get("score"),
            about=results.get("answer"),
        )
