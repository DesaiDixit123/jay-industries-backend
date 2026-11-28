import { sendError } from '../utils/apiResponse.js';

const errorHandler = (err, req, res, _next) => {
  const isDev = process.env.NODE_ENV !== 'production';

  if (err.name === 'CastError') {
    return sendError(res, 'Invalid resource identifier provided.', 400);
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return sendError(res, 'Validation failed.', 400, errors);
  }

  if (err.code === 11000) {
    return sendError(res, 'A record with this unique value already exists.', 409);
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode >= 500 && !isDev
      ? 'An unexpected server error occurred. Please try again later.'
      : err.message || 'Internal server error';

  if (isDev) {
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);
  }

  return sendError(res, message, statusCode);
};

export default errorHandler;
