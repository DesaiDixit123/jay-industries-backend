import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { createEnquiryRecord } from '../services/enquiryService.js';

export const submitEnquiry = asyncHandler(async (req, res) => {
  const result = await createEnquiryRecord(req.body);
  return sendSuccess(
    res,
    result,
    'Your quotation request has been received. Our engineering sales team will respond shortly.',
    201
  );
});
