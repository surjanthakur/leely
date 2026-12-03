from time import perf_counter

import uvicorn
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware

# from fastapi.middleware.trustedhost import TrustedHostMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from .core import (
    get_logger,
    project_env_settings,
    register_leely_exception_handlers,
    setup_logging,
)
from .routes import search_router
from .utils.rate_limiter import rate_limiter

logger = get_logger(__name__)

setup_logging()


app = FastAPI(
    title=project_env_settings.APP_NAME,
    version=project_env_settings.VERSION,
    description="API for LeelyAgent.",
    docs_url="/docs" if project_env_settings.APP_ENVIRONMENT != "production" else None,
    redoc_url="/redoc"
    if project_env_settings.APP_ENVIRONMENT != "production"
    else None,
    openapi_url=f"{project_env_settings.API_V2_PATH}/openapi.json",
)


app.state.limiter = rate_limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
register_leely_exception_handlers(app)
normalized_allowed_origins: list[str] = [project_env_settings.FRONTEND_ORIGIN.strip()]


# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=normalized_allowed_origins,
    allow_credentials=True,
    allow_methods=["POST ,GET"],
    allow_headers=["*"],
)


# app.add_middleware(
#     TrustedHostMiddleware,
#     allowed_hosts=[
#         project_env_settings.BACKEND_HOSTNAME,
#         project_env_settings.FRONTEND_HOSTNAME,
#     ],
# )


# Logging time taken for each api request
@app.middleware("http")
async def log_response_time(request: Request, call_next):
    start_time = perf_counter()
    response = await call_next(request)
    process_time = perf_counter() - start_time
    logger.info(
        f"Request: {request.url.path} [{request.base_url}] completed in {process_time:.4f} seconds."
    )
    return response


app.include_router(router=search_router)


# health check route
@app.get("/api/v1/health", status_code=status.HTTP_200_OK, tags=["health_check route"])
@rate_limiter.limit("10/minute")
def health_checks_route(request: Request):  # noqa: ARG001
    return {"status": "ok"}


if __name__ == "__main__":
    logger.info(
        "Starting leely Backend on http://%s:%s/",
        project_env_settings.APP_HOST,
        str(project_env_settings.APP_PORT),
    )

    uvicorn.run(app, host=project_env_settings.APP_HOST, port=project_env_settings.APP_PORT)
