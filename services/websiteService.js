import Company from '../models/Company.js';
import Banner from '../models/Banner.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Service from '../models/Service.js';
import Capability from '../models/Capability.js';
import Industry from '../models/Industry.js';
import Gallery from '../models/Gallery.js';
import FAQ from '../models/FAQ.js';
import SiteContent from '../models/SiteContent.js';

export const getAggregatedWebsiteData = async () => {
  const [
    company,
    banners,
    categories,
    products,
    services,
    capabilities,
    industries,
    gallery,
    faqs,
    siteContentDocs,
  ] = await Promise.all([
    Company.findOne({ key: 'primary' }).lean(),
    Banner.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    Category.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    Product.find({ isActive: true })
      .populate('categoryId', 'name slug displayOrder')
      .sort({ displayOrder: 1 })
      .lean(),
    Service.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    Capability.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    Industry.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    Gallery.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    FAQ.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    SiteContent.find({ isActive: true }).lean(),
  ]);

  const sections = siteContentDocs.reduce((acc, doc) => {
    acc[doc.sectionKey] = doc;
    return acc;
  }, {});

  return {
    company,
    banners,
    categories,
    products,
    services,
    capabilities,
    industries,
    gallery,
    faqs,
    sections,
  };
};
