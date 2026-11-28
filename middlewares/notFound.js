import { sendError } from '../utils/apiResponse.js';

const notFound = (req, res) => {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
};

export default notFound;
