from typing import Literal

from pydantic import BaseModel, Field


class SearchQueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=100)
    max_results: int = Field(default=5, gt=0, le=10)
    search_depth: Literal["advanced", "basic", "fast", "ultra-fast"] = Field(
        default="fast"
    )
    include_domains: list[str] = Field(..., min_length=1)


class ResourceResponse(BaseModel):
    title: str
    link: str
    about: str
    score: float
    published_in: str


class ParsedQueriesResponse(BaseModel):
    queries: list[str] = Field(..., min_length=1, max_length=10)


class SortedResoursesResponse(BaseModel):
    resources: list[ResourceResponse]
