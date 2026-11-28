import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

export const getProducts = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { isActive: true };

  if (category && typeof category === 'string' && category !== 'all') {
    const slug = category.trim().toLowerCase();
    const matchedCategory = await Category.findOne({ slug, isActive: true }).select('_id').lean();
    if (!matchedCategory) {
      return sendSuccess(res, [], 'No products found for this category', 200, { total: 0 });
    }
    filter.categoryId = matchedCategory._id;
  }

  const products = await Product.find(filter)
    .populate('categoryId', 'name slug displayOrder')
    .sort({ displayOrder: 1 })
    .lean();

  return sendSuccess(res, products, 'Products fetched successfully', 200, {
    total: products.length,
  });
});

export const getProductBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const product = await Product.findOne({ slug, isActive: true })
    .populate('categoryId', 'name slug displayOrder')
    .lean();

  if (!product) {
    return sendError(res, 'Product not found.', 404);
  }

  return sendSuccess(res, product, 'Product details fetched successfully');
});
