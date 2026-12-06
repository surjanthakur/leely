from typing import Literal

from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    user_query: str = Field(..., min_length=1, max_length=100)
    max_results: int = Field(default=5, title="results of resources", gt=0, le=10)
    search_depth: Literal["advanced", "basic", "fast", "ultra-fast"] = Field(
        default="fast"
    )
    include_domains: list[str] = Field(
        default=["x.com", "reddit.com", "medium.com"], min_length=1
    )


class ResourceValidation(BaseModel):
    title: str
    website_link: str
    score: float
    content: str
    published_in: str = Field(default="recent")


class ParsedQueriesValidation(BaseModel):
    queries: list[str] = Field(default=[], min_length=1, max_length=10)


class UnsortedResourcesResponse(BaseModel):
    original_query: str = Field(..., min_length=1, max_length=100)
    unsorted_resources: list[list[dict]] = Field(..., min_length=1)


class SortedResourcesResposne(BaseModel):
    original_query: str = Field(..., min_length=1, max_length=100)
    sorted_resources: list[ResourceValidation] = Field(..., min_length=1)
