import { Router } from 'express';
import { getHealth, getWebsiteData } from '../controllers/websiteController.js';
import {
  getCompany,
  getBanners,
  getCategories,
  getCapabilities,
  getIndustries,
  getGallery,
  getFaqs,
} from '../controllers/contentController.js';
import { getProducts, getProductBySlug } from '../controllers/productController.js';
import { getServices, getServiceBySlug } from '../controllers/serviceController.js';
import { submitEnquiry } from '../controllers/enquiryController.js';
import { enquiryValidationRules, validateEnquiry } from '../validators/enquiryValidator.js';
import { enquiryLimiter } from '../middlewares/rateLimiter.js';

const router = Router();

router.get('/health', getHealth);
router.get('/website', getWebsiteData);

router.get('/company', getCompany);
router.get('/banners', getBanners);
router.get('/categories', getCategories);
router.get('/products', getProducts);
router.get('/products/:slug', getProductBySlug);
router.get('/services', getServices);
router.get('/services/:slug', getServiceBySlug);
router.get('/capabilities', getCapabilities);
router.get('/industries', getIndustries);
router.get('/gallery', getGallery);
router.get('/faqs', getFaqs);

router.post('/enquiries', enquiryLimiter, enquiryValidationRules, validateEnquiry, submitEnquiry);

export default router;
