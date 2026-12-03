from fastapi import APIRouter, Request, status

router = APIRouter()


@router.post("/signup", status_code=status.HTTP_201_CREATED)
async def create_user():
    pass


@router.get("/login", status_code=status.HTTP_200_OK)
async def login_user():
    pass


@router.delete("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user():
    pass
