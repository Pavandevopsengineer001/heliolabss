import mongoose, { Schema, Document } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  parentCategory?: Schema.Types.ObjectId;
  subcategories: Schema.Types.ObjectId[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: String,
    image: String,
    icon: String,
    parentCategory: { type: Schema.Types.ObjectId, ref: 'Category' },
    subcategories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    featured: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export default mongoose.model<ICategory>('Category', CategorySchema);
