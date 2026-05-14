from fastapi import FastAPI

from fastapi.middleware.cors import (
    CORSMiddleware
)
from app.routes import admin

from app.routes import videos
from app.routes import (
    auth,
    analytics,
    planner,
    ai,
    tests,
    user,
    progress,
    admin
)

from app.core.init_db import (
    create_tables
)

create_tables()

app = FastAPI(
    title="GATE AI Coach API"
)

# CORS

app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)

# ROUTERS

app.include_router(
    auth.router
)
app.include_router(
    admin.router
)

app.include_router(
    analytics.router
)

app.include_router(
    planner.router
)

app.include_router(
    ai.router
)

app.include_router(
    tests.router
)

app.include_router(
    user.router
)
app.include_router(
    videos.router
)

app.include_router(
    progress.router
)

# ROOT

@app.get("/")

def root():

    return {

        "message":
        "GATE AI Coach Backend Running"

    }