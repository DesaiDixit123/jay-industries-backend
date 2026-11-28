import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, trim: true, default: '' },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

categorySchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('Category', categorySchema);
