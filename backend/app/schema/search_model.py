from typing import Literal

from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    user_query: str = Field(
        ...,
        min_length=1,
        max_length=100,
    )
    max_results: int = Field(default=5, title="results of resources", gt=0, le=10)
    search_depth: Literal["advanced", "basic", "fast", "ultra-fast"] = Field(
        default="fast", title="dept of search result"
    )
    include_domains: list[str] = Field(
        default=["x.com", "reddit.com", "medium.com"], min_length=1
    )


class SearchResponse(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    website_link: str = Field(..., min_length=1)
    score: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=50)
    about: str = Field(..., min_length=1, max_length=500)
