# Leely backend

The backend is a Python 3.11+ API built with FastAPI. It exposes a health check
and a web-resource search endpoint backed by Tavily search api. This guide covers local
setup, configuration, the current source layout, and contribution basics.

## Backend layout

backend/
├── .env.example # Safe starter template for local configuration
├── .gitignore # Files and folders excluded from Git
├── .python-version # Python version selected by uv
├── pyproject.toml # Project metadata, dependencies, and tool configuration
├── uv.lock # Locked dependency versions (if present)
│
└── app/
├── main.py # FastAPI application entry point
│
├── core/
│ ├── **init**.py
│ ├── settings.py # Application configuration and environment settings
│ ├── logging.py # Logging configuration
│ │
│ ├── errors/
│ │ ├── **init**.py
│ │ ├── error_codes.py # Application error codes
│ │ └── exceptions.py # Custom application exceptions
│ │
│ ├── llm/
│ │ ├── **init**.py
│ │ ├── llm_provider.py # LLM provider integration
│ │ └── system_prompt.py # System prompts for the LLM
│ │
│ └── tavily/
│ ├── **init**.py
│ └── tavily_search_provider.py # Tavily search integration
│
├── routes/
│ ├── **init**.py
│ └── search.py # Search API endpoint
│
├── schema/
│ ├── **init**.py
│ └── search_model.py # Search request/response schemas
│
├── services/
│ ├── **init**.py
│ └── search_services.py # Search orchestration and business logic
│
└── utils/
├── **init**.py
└── search_utils.py # Shared search utility functions

The `.venv/`, `.env`, and generated `app.log` are local files and should not be
committed. There is currently no database or authentication flow in this
backend right now.

## Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- Python 3.11 or newer
- A Tavily API key for the search endpoint

`uv` reads the Python version from `.python-version`, creates the backend
virtual environment, and installs the exact dependencies recorded in
`uv.lock`.

## Configure the environment

Run these commands from the repository root for a fresh checkout:

```sh
cd backend
uv sync
test -f .env || cp .env.example .env
```

Edit `backend/.env` and replace the Tavily placeholder with a key from your
Tavily account. Keep real API keys and Sentry DSNs private; `.env` is ignored by
Git. Do not overwrite an existing `.env` if it already contains your local
settings.

| Variable                 | Required | Purpose                                                                                        |
| ------------------------ | -------- | ---------------------------------------------------------------------------------------------- |
| `APP_NAME`               | Yes      | Application name used by FastAPI and Sentry metadata.                                          |
| `VERSION`                | Yes      | Application version used by FastAPI and Sentry metadata.                                       |
| `APP_ENVIRONMENT`        | Yes      | Runtime environment name, for example `development` or `production`.                           |
| `LOG_LEVEL`              | Yes      | Python logging level, for example `INFO` or `DEBUG`.                                           |
| `API_V2_PATH`            | Yes      | API v2 prefix used by application routers, for example `/api/v2`.                              |
| `FRONTEND_PREFIX_ORIGIN` | Yes      | Allowed frontend origin for CORS, such as `https://www.leely.fun`; do not include a URL path.  |
| `PRODUCTION_SENTRY_URL`  | No       | Sentry DSN used for production error monitoring. Leave empty to disable Sentry reporting.      |
| `TRAVILY_API_KEY`        | Yes      | API key used to authenticate requests to the Tavily search client.                             |
| `GROQ_API_KEY`           | Yes      | API key used to authenticate requests to the Groq LLM API.                                     |
| `MODEL_NAME`             | Yes      | Name of the LLM model used by the application, for example `openai/gpt-oss-20b`.               |
| `LLM_TEMPERATURE`        | Yes      | Controls the randomness of LLM responses. Higher values generally produce more varied outputs. |

The settings loader reads `backend/.env` regardless of the current working
directory. Process environment variables can also provide settings and take
precedence over values in the file.

## Run locally

From `backend/`:

```sh
uv run fastapi dev
```

The FastAPI CLI uses the entrypoint configured in `pyproject.toml` and starts
the development server at <http://localhost:8000> with reload enabled. You can
also launch Uvicorn directly:

```sh
uv run uvicorn app.main:app --reload
```

Use `uv run ...` for project commands so they run in the managed environment
without manually activating `.venv`. To refresh dependencies after changing
`pyproject.toml`, run:

```sh
uv lock
uv sync
```

## API

In development, interactive API documentation is available at
<http://localhost:8000/docs>. The OpenAPI document is at
<http://localhost:8000/api/v1/openapi.json>. Documentation endpoints are
disabled when `ENVIRONMENT=production`.

### Health check

```http
GET /api/v2/health
```

Example response:

```json
{ "status": "ok" }
```

The health check is limited to 10 requests per minute per client IP.

## Run tests

From `backend/`, run the service and route tests with:

```sh
uv run pytest
```

The tests mock the Tavily client, so they do not make external requests or need
a live Tavily key. Application settings still need to be configured as
described above.

## Contributing

1. Fork the repository and create a focused branch for your change.
2. Make changes in `backend/` for API behavior, configuration, or backend
   documentation. Keep secrets out of commits and update `.env.example` when
   adding or changing configuration.
3. Run the API locally and check the health endpoint. For search changes, use
   the interactive docs or a local request with your own Tavily key.
4. Describe the change and the checks you ran in your pull request.

Add backend tests under `test/` and keep external services mocked so the test
suite remains reliable and safe to run locally and in CI.
