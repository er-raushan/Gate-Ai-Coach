from fastapi import APIRouter

router = APIRouter(
    prefix="/planner",
    tags=["Planner"]
)

@router.get("/")

def planner():

    return {

        "today_plan": [

            "Revise DBMS",

            "Solve 50 PYQs",

            "Mock Test"

        ]

    }