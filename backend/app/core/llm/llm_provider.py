import asyncio

from groq import (
    APIConnectionError,
    APIStatusError,
    APITimeoutError,
    AuthenticationError,
    RateLimitError,
)
from langchain_core.messages import (
    AIMessage,
    HumanMessage,
    SystemMessage,
)
from langchain_groq import ChatGroq

from ..errors import LeelyBaseError, LeelyErrorCodes
from .system_prompt import SYSTEM_PROMPT


class LlmModelProvider:
    def __init__(
        self,
        api_key: str,
        model_name: str,
        temperature: float,
    ) -> None:

        self._system_prompt = SYSTEM_PROMPT

        # Initialize model once
        self._init_model = ChatGroq(
            api_key=api_key,
            model=model_name or "openai/gpt-oss-20b",
            name="leely",
            temperature=temperature,
            timeout=30.4,
        )

    async def get_llm_response(
        self,
        user_query: str,
    ) -> AIMessage:

        messages = [
            SystemMessage(content=self._system_prompt),
            HumanMessage(content=user_query),
        ]

        try:
            response = await asyncio.create_task(self._init_model.ainvoke(messages))
            return response.text()

        except AuthenticationError as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.LLM_PROVIDER_ERROR,
                detail="API authenctication failed to connection to groq model 'groq api_key error' ",
            ) from exc

        except RateLimitError as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.RATE_LIMITED, detail="api max req reached"
            ) from exc

        except APITimeoutError as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.TIMEOUT_ERROR, detail="api timeout error."
            ) from exc

        except APIConnectionError as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.LLM_PROVIDER_ERROR,
                detail=f"{exc.message}",
            ) from exc

        except APIStatusError as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.LLM_PROVIDER_ERROR,
                detail=f"{exc.message.title()}",
                status_code_override=exc.status_code,
            ) from exc

        except Exception as exc:
            raise LeelyBaseError(
                error_codes=LeelyErrorCodes.LLM_PROVIDER_ERROR,
                detail="unexpected error",
            ) from exc
