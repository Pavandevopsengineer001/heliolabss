import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { blogPosts } from '@/data/catalog';
import { formatDate } from '@/utils/helpers';

export default function BlogPage() {
  return (
    <div className="container py-12">
      <div className="mb-10 max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase text-primary">Skin Notes</p>
        <h1 className="mb-4 text-4xl font-black text-black">Evidence-led skincare guides</h1>
        <p className="text-lg text-text-secondary">
          Practical routines and ingredient explainers from the HelioLabs team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post._id} className="overflow-hidden rounded-lg border border-gray-neutral bg-white">
            <div className="relative h-56 bg-light-gray">
              <Image src={post.featuredImage} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center gap-3 text-sm text-text-secondary">
                <span>{post.category}</span>
                <span className="flex items-center gap-1"><FiClock /> {post.readTime} min</span>
              </div>
              <h2 className="mb-3 text-xl font-bold">{post.title}</h2>
              <p className="mb-5 text-text-secondary">{post.excerpt}</p>
              <p className="mb-5 text-sm text-text-light">{formatDate(post.publishedAt)}</p>
              <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
                Read article
                <FiArrowRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
