import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  thumbnail: string;
  ingredients: {
    name: string;
    percentage?: number;
    benefit: string;
  }[];
  howToUse: string;
  benefits: string[];
  skinType: string[];
  skinConcern: string[];
  spfLevel?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller: boolean;
  isNew: boolean;
  isOnOffer: boolean;
  clinicalBadges: string[];
  doctorRecommended: boolean;
  relatedProducts: Schema.Types.ObjectId[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    category: { type: String, required: true, index: true },
    subcategory: String,
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    discount: { type: Number, default: 0, min: 0, max: 100 },
    images: [{ type: String, required: true }],
    thumbnail: { type: String, required: true },
    ingredients: [
      {
        name: String,
        percentage: Number,
        benefit: String,
      },
    ],
    howToUse: String,
    benefits: [String],
    skinType: { type: [String], default: [] },
    skinConcern: { type: [String], default: [] },
    spfLevel: Number,
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    isBestSeller: { type: Boolean, default: false, index: true },
    isNew: { type: Boolean, default: true, index: true },
    isOnOffer: { type: Boolean, default: false, index: true },
    clinicalBadges: [String],
    doctorRecommended: { type: Boolean, default: false },
    relatedProducts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
    seoTitle: String,
    seoDescription: String,
    seoKeywords: [String],
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', description: 'text' });

export default mongoose.model<IProduct>('Product', ProductSchema);
