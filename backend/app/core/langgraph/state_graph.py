from langgraph.graph import StateGraph
from pydantic import BaseModel, Field


class Resource(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    website_link: str = Field(..., min_length=1)
    score: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=50)
    about: str = Field(..., min_length=1, max_length=500)


class LanggraphState(StateGraph):
    original_query: str
    optimized_queries: list[str]
    optimized_resources: list[Resource]
