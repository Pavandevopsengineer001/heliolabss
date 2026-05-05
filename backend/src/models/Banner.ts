import mongoose, { Schema, Document } from 'mongoose';

export interface IBanner extends Document {
  title: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  position: number;
  isActive: boolean;
  type: 'hero' | 'featured' | 'offer';
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    title: { type: String, required: true },
    description: String,
    image: { type: String, required: true },
    mobileImage: String,
    link: String,
    position: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
    type: { type: String, enum: ['hero', 'featured', 'offer'], default: 'hero' },
    startDate: { type: Date, default: new Date() },
    endDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model<IBanner>('Banner', BannerSchema);
