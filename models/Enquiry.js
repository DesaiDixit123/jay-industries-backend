import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    enquiryReference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    companyName: { type: String, trim: true, maxlength: 160, default: '' },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      default: null,
    },
    subjectLabel: { type: String, trim: true, maxlength: 200, default: '' },
    quantity: { type: String, trim: true, maxlength: 80, default: '' },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    source: { type: String, trim: true, default: 'website-quote-form', maxlength: 80 },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Quoted', 'Closed'],
      default: 'New',
      index: true,
    },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ email: 1, createdAt: -1 });

export default mongoose.model('Enquiry', enquirySchema);
