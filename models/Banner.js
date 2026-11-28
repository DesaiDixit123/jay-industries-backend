import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    eyebrow: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    desktopImage: { type: String, required: true, trim: true },
    mobileImage: { type: String, required: true, trim: true },
    imageAlt: { type: String, trim: true, default: '' },
    primaryButtonText: { type: String, required: true, trim: true },
    primaryButtonLink: { type: String, required: true, trim: true },
    secondaryButtonText: { type: String, trim: true, default: '' },
    secondaryButtonLink: { type: String, trim: true, default: '' },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

bannerSchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('Banner', bannerSchema);
