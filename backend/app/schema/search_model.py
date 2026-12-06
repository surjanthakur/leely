from typing import Literal

from pydantic import BaseModel, Field
from pydantic_core import Url


class SearchQueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=100)
    max_results: int = Field(default=5, gt=0, le=10)
    search_depth: Literal["advanced", "basic", "fast", "ultra-fast"] = Field(
        default="fast"
    )
    include_domains: list[str] = Field(..., min_length=1)


class ResourceResponse(BaseModel):
    title:str
    about:str
    link:Url
    score:float


class ParsedQueriesResponse(BaseModel):
    queries: list[str] = Field(... , min_length=1, max_length=10)


