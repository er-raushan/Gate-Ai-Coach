from fastapi import APIRouter

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

@router.get("/recommendations")

def recommendations():

    return {

        "recommendation":
        "Revise DBMS today"

    }