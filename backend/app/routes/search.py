from fastapi import APIRouter, status

from ..core import project_env_settings
from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import ResourceResponse, SearchQueryRequest
from ..services import search_resources_service

router = APIRouter(prefix=f"{project_env_settings.API_V2_PATH}")


@router.post(
    "/search",
    status_code=status.HTTP_200_OK,
    name="search route",
)
async def search_resources(search_query: SearchQueryRequest) -> list[ResourceResponse]:
    if not search_query.query:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.VALIDATION_ERROR,
            detail="invalid input field user_query.",
        )
    response = await search_resources_service(search_query)
    return response
