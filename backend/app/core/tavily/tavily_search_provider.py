from tavily import AsyncTavilyClient

from ...schema import SearchRequest

EXCLUDE_DOMAINS = [
    "youtube.com",
    "instagram.com",
    "tiktok.com",
]

INCLUDE_DOMAINS = ["reddit.com" , "x.com" , "medium.com" ,"scholar.google.com" , "www.reddit.com" , "thehackernews.com"]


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
            query=query or req_data.user_query,
            search_depth=req_data.search_depth or "ultra-fast",
            max_results=req_data.max_results or 1,
            include_domains=req_data.include_domains or  INCLUDE_DOMAINS,
            include_domains_mode="prefer",
            exclude_domains=EXCLUDE_DOMAINS,
            include_published_date=True,
            include_raw_content=False,
            language="en",
        )
        return results.get("results")
