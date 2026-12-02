from fastapi import status , Request , APIRouter
from ..schema import SearchRequest

router = APIRouter()

@router.post("/search/by{user_id}", status_code=status.HTTP_200_OK ,name="search route")
async def search_resources(user_id:str , req_data:SearchRequest)