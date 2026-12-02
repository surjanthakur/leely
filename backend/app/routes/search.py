from fastapi import APIRouter, Request, status

from ..core.errors import LeelyBaseError, LeelyErrorCodes
from ..schema import SearchRequest

router = APIRouter()


@router.post("/search/by{user_id}", status_code=status.HTTP_200_OK, name="search route")
async def search_resources(user_id: str, req_data: SearchRequest, req: Request):
    if not user_id:
        raise LeelyBaseError(
            error_codes=LeelyErrorCodes.VALIDATION_ERROR,
            detail="user id not found",
            extra={"path": req.url.path, "base_url": req.base_url},
        )
