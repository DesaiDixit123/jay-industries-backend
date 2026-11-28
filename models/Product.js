import mongoose from 'mongoose';

const specificationItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    images: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one product image is required',
      },
    },
    material: { type: String, trim: true, default: 'Available on Request' },
    finish: { type: String, trim: true, default: 'Available on Request' },
    specifications: { type: [specificationItemSchema], default: [] },
    customizationOptions: { type: [String], default: [] },
    applications: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false, index: true },
    displayOrder: { type: Number, required: true, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    isDemoRecord: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ isActive: 1, displayOrder: 1 });
productSchema.index({ isActive: 1, categoryId: 1, displayOrder: 1 });

export default mongoose.model('Product', productSchema);
