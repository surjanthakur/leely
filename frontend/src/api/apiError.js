import axios from 'axios';

class ApiErrorClass extends Error {
  constructor({ message, status = null, fieldErrors = {} }) {
    super(message);

    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const getDefaultMessage = (status) => {
  const messages = {
    400: 'Invalid request. Please try again.',
    401: 'Please log in to continue.',
    403: "You don't have permission to do this.",
    404: 'The requested resource was not found.',
    429: 'Too many requests. Please try again later.',
    500: 'Something went wrong on our server.',
    502: 'The server is temporarily unavailable.',
    503: 'Service is temporarily unavailable.',
  };

  return messages[status] || '500: Something went wrong. Please try again.';
};

const NormalizeApiError = (error) => {
  // Don't convert axios cancelled requests into user-facing errors.
  if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
    return error;
  }

  // Request was sent, but no response was received.
  if (!error.response) {
    const message =
      error.code === 'ECONNABORTED'
        ? '408: The request timed out. Please try again.'
        : '503: Unable to connect to the server. Check your internet connection.';

    return new ApiErrorClass({ message });
  }

  const { status, data } = error.response;

  // Handle FastAPI/Pydantic req validation errors.
  if (status === 422 && Array.isArray(data?.detail)) {
    const fieldErrors = {};

    data.detail.forEach((item) => {
      const field = item.loc?.[item.loc.length - 1] || 'form';

      fieldErrors[field] = item.msg || 'Invalid value.';
    });

    return new ApiErrorClass({
      message: 'Please check your input and try again.',
      status,
      fieldErrors,
    });
  }

  // Handle HTTPException(detail="...") and other API messages.
  const message =
    (typeof data?.detail === 'string' && data?.detail) ||
    data?.message ||
    getDefaultMessage(status);

  return new ApiErrorClass({
    message,
    status,
  });
};

export { ApiErrorClass, NormalizeApiError };
