import mongoose, { Schema, Document } from 'mongoose';

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    image: string;
  };
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  readTime: number;
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    featuredImage: String,
    category: { type: String, required: true, index: true },
    tags: [String],
    author: {
      name: String,
      image: String,
    },
    seoTitle: String,
    seoDescription: String,
    seoKeywords: [String],
    readTime: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false, index: true },
    publishedAt: Date,
  },
  { timestamps: true }
);

BlogPostSchema.index({ title: 'text', content: 'text', excerpt: 'text' });

export default mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);
