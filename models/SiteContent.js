import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    sectionKey: { type: String, required: true, unique: true, trim: true, lowercase: true },
    eyebrow: { type: String, trim: true, default: '' },
    heading: { type: String, required: true, trim: true },
    subheading: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    content: { type: mongoose.Schema.Types.Mixed, default: {} },
    images: { type: [String], default: [] },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
