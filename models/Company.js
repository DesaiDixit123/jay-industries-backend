import mongoose from 'mongoose';

const socialLinksSchema = new mongoose.Schema(
  {
    linkedin: { type: String, trim: true, default: '' },
    instagram: { type: String, trim: true, default: '' },
    facebook: { type: String, trim: true, default: '' },
    youtube: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const companySchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'primary', trim: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    logo: {
      wordmark: { type: String, default: 'JAY INDUSTRIES' },
      accentText: { type: String, default: 'INDUSTRIES' },
      markType: { type: String, default: 'geometric-monogram' },
      imageUrl: { type: String, default: '' },
    },
    description: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    secondaryPhone: { type: String, trim: true, default: '' },
    locationShort: { type: String, trim: true, default: '' },
    address: { type: String, required: true, trim: true },
    workingHours: { type: String, required: true, trim: true },
    socialLinks: { type: socialLinksSchema, default: () => ({}) },
    seoTitle: { type: String, required: true, trim: true },
    seoDescription: { type: String, required: true, trim: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Company', companySchema);
