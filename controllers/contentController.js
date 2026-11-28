import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import Company from '../models/Company.js';
import Banner from '../models/Banner.js';
import Category from '../models/Category.js';
import Capability from '../models/Capability.js';
import Industry from '../models/Industry.js';
import Gallery from '../models/Gallery.js';
import FAQ from '../models/FAQ.js';

export const getCompany = asyncHandler(async (_req, res) => {
  const company = await Company.findOne({ key: 'primary' }).lean();
  if (!company) {
    return sendError(res, 'Company profile not configured.', 404);
  }
  return sendSuccess(res, company, 'Company profile fetched successfully');
});

export const getBanners = asyncHandler(async (_req, res) => {
  const banners = await Banner.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, banners, 'Banners fetched successfully', 200, { total: banners.length });
});

export const getCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, categories, 'Categories fetched successfully', 200, {
    total: categories.length,
  });
});

export const getCapabilities = asyncHandler(async (_req, res) => {
  const capabilities = await Capability.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, capabilities, 'Manufacturing capabilities fetched successfully', 200, {
    total: capabilities.length,
  });
});

export const getIndustries = asyncHandler(async (_req, res) => {
  const industries = await Industry.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, industries, 'Industries fetched successfully', 200, {
    total: industries.length,
  });
});

export const getGallery = asyncHandler(async (_req, res) => {
  const gallery = await Gallery.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, gallery, 'Gallery fetched successfully', 200, { total: gallery.length });
});

export const getFaqs = asyncHandler(async (_req, res) => {
  const faqs = await FAQ.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  return sendSuccess(res, faqs, 'FAQs fetched successfully', 200, { total: faqs.length });
});
