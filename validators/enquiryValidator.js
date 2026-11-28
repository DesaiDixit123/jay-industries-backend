import { body, validationResult } from 'express-validator';
import { sendError } from '../utils/apiResponse.js';

export const enquiryValidationRules = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 2, max: 120 })
    .withMessage('Full name must be between 2 and 120 characters.')
    .escape(),

  body('companyName')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 160 })
    .withMessage('Company name cannot exceed 160 characters.')
    .escape(),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .matches(/^[+]?[0-9\s\-().]{7,25}$/)
    .withMessage('Please enter a valid phone number.'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail()
    .isLength({ max: 160 })
    .withMessage('Email address is too long.'),

  body('productId')
    .optional({ values: 'falsy' })
    .isMongoId()
    .withMessage('Invalid product selection.'),

  body('serviceId')
    .optional({ values: 'falsy' })
    .isMongoId()
    .withMessage('Invalid service selection.'),

  body('subjectLabel')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 200 })
    .withMessage('Selected product/service label is too long.')
    .escape(),

  body('quantity')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 80 })
    .withMessage('Quantity specification cannot exceed 80 characters.')
    .escape(),

  body('message')
    .trim()
    .notEmpty()
    .withMessage('Project requirements are required.')
    .isLength({ min: 10, max: 3000 })
    .withMessage('Project requirements must be between 10 and 3000 characters.')
    .escape(),

  body('source')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 80 })
    .escape(),
];

export const validateEnquiry = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return sendError(res, 'Please review the highlighted fields and try again.', 422, errors);
  }
  return next();
};
