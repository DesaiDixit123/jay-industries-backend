import Enquiry from '../models/Enquiry.js';
import Product from '../models/Product.js';
import Service from '../models/Service.js';
import { generateEnquiryReference } from '../utils/generateReference.js';

export const createEnquiryRecord = async (payload) => {
  const {
    fullName,
    companyName = '',
    phone,
    email,
    productId = null,
    serviceId = null,
    subjectLabel = '',
    quantity = '',
    message,
    source = 'website-quote-form',
  } = payload;

  // Duplicate submission guard: same email + same message within last 2 minutes
  const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
  const existingDuplicate = await Enquiry.findOne({
    email: email.toLowerCase(),
    message,
    createdAt: { $gte: twoMinutesAgo },
  }).lean();

  if (existingDuplicate) {
    const err = new Error(
      `Your enquiry was already received (Reference: ${existingDuplicate.enquiryReference}). Our team will get back to you shortly.`
    );
    err.statusCode = 409;
    throw err;
  }

  let validProductId = null;
  let validServiceId = null;
  let resolvedLabel = subjectLabel;

  if (productId) {
    const prod = await Product.findOne({ _id: productId, isActive: true }).select('_id name').lean();
    if (prod) {
      validProductId = prod._id;
      if (!resolvedLabel) resolvedLabel = prod.name;
    }
  }

  if (serviceId) {
    const svc = await Service.findOne({ _id: serviceId, isActive: true }).select('_id title').lean();
    if (svc) {
      validServiceId = svc._id;
      if (!resolvedLabel) resolvedLabel = svc.title;
    }
  }

  const enquiry = await Enquiry.create({
    enquiryReference: generateEnquiryReference(),
    fullName,
    companyName,
    phone,
    email,
    productId: validProductId,
    serviceId: validServiceId,
    subjectLabel: resolvedLabel,
    quantity,
    message,
    source,
    status: 'New',
  });

  return {
    enquiryReference: enquiry.enquiryReference,
    status: enquiry.status,
    createdAt: enquiry.createdAt,
  };
};
