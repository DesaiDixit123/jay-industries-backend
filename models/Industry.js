import mongoose from 'mongoose';

const industrySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    gridSpan: { type: String, enum: ['large', 'wide', 'standard'], default: 'standard' },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

industrySchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('Industry', industrySchema);
