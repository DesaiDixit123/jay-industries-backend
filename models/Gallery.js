import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    aspectHint: { type: String, enum: ['landscape', 'portrait', 'square'], default: 'landscape' },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

gallerySchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('Gallery', gallerySchema);
