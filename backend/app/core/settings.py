from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

env_path = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        title="env file config's",
        env_file=env_path,
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # project configs
    APP_NAME: str = "Leely"
    VERSION: str
    APP_ENVIRONMENT: str
    API_V2_PATH: str
    APP_HOST: str
    APP_PORT: str

    # cors configs
    FRONTEND_ORIGIN: str = "http://localhost:5173"
    FRONTEND_HOSTNAME: str
    BACKEND_HOSTNAME: str

    # logs configs
    LOG_LEVEL: str = "DEBUG"
    PRODUCTION_SENTRY_URL: str

    # tavily configs
    TRAVILY_API_KEY: str

    # llm configs
    GROQ_API_KEY: str
    MODEL_NAME: str
    LLM_TEMPERATURE: float


project_env_settings = Settings()
