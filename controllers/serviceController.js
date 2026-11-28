import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import Service from '../models/Service.js';

export const getServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, services, 'Services fetched successfully', 200, {
    total: services.length,
  });
});

export const getServiceBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const service = await Service.findOne({ slug, isActive: true }).lean();

  if (!service) {
    return sendError(res, 'Service not found.', 404);
  }

  return sendSuccess(res, service, 'Service details fetched successfully');
});
