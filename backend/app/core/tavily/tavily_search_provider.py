from tavily import AsyncTavilyClient

from ...schema import SearchQueryRequest
from ..settings import project_env_settings

EXCLUDE_DOMAINS = [
    "youtube.com",
    "instagram.com",
    "tiktok.com",
]

INCLUDE_DOMAINS = [
    "reddit.com",
    "x.com",
    "medium.com",
    "scholar.google.com",
    "www.reddit.com",
    "thehackernews.com",
]


class TavilySearchApiProvider:
    """### tavily search api provider to fetch resources based on certain requirements\n
    params: api_key:tavily search api key
    """

    def __init__(self, api_key: str) -> None:
        self._tavily_client = AsyncTavilyClient(api_key=api_key)

    async def get_resources(
        self,
        optm_query: str,  # llm generated query.
        req: SearchQueryRequest,
    ) -> list[dict]:
        results = await self._tavily_client.search(
            query=optm_query or req.query,
            search_depth=req.search_depth or "ultra-fast",
            max_results=req.max_results or 1,
            include_domains=req.include_domains or INCLUDE_DOMAINS,
            include_domains_mode="prefer",
            exclude_domains=EXCLUDE_DOMAINS,
            include_published_date=True,
            include_raw_content=False,
            language="en",
        )
        normalized_resources = []
        resources_list: list[dict] = results.get("results")

        for resource in resources_list:
            n_resource = {
                "title": resource.get("title"),
                "about": resource.get("content"),
                "link": resource.get("url"),
                "score": resource.get("score"),
            }
            normalized_resources.append(n_resource)
        return normalized_resources


test1 = TavilySearchApiProvider(api_key=project_env_settings.TRAVILY_API_KEY)
