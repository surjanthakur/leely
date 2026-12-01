from tavily import AsyncTavilyClient

from .settings import settings

tavily_client = AsyncTavilyClient(api_key=settings.TRAVILY_API_KEY)


EXCLUDED_DOMAINS = [
    "youtube.com",
    "instagram.com",
    "tiktok.com",
]



class TavilySearchApiProvider:
    """### tavily search api provider to fetch resources base on certain requirements\n
       params: api_key:tavily search api key
    """

    def __init__(self , api_key:str) -> None:
        pass

    async def get_resources():
        pass
