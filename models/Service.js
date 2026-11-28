import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, required: true, trim: true },
    detailedDescription: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    image: { type: String, required: true, trim: true },
    icon: { type: String, trim: true, default: 'Cog' },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

serviceSchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('Service', serviceSchema);
