import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { blogPosts } from '@/data/catalog';
import { formatDate } from '@/utils/helpers';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container py-12">
      <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-text-secondary hover:text-primary">
        <FiArrowLeft />
        Back to blog
      </Link>
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase text-primary">{post.category}</p>
        <h1 className="mb-4 text-4xl font-black leading-tight text-black">{post.title}</h1>
        <p className="mb-8 text-text-secondary">{formatDate(post.publishedAt)} • {post.readTime} min read</p>
      </div>
      <div className="relative mx-auto mb-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-lg bg-light-gray">
        <Image src={post.featuredImage} alt={post.title} fill priority className="object-cover" />
      </div>
      <div className="mx-auto max-w-3xl">
        <p className="text-xl leading-9 text-text-primary">{post.content}</p>
        <div className="mt-10 rounded-lg bg-light-gray p-6">
          <h2 className="mb-2 text-xl font-bold">Build the routine</h2>
          <p className="mb-4 text-text-secondary">Explore dermatologist-tested products that fit this guide.</p>
          <Link href="/shop" className="font-bold text-primary hover:underline">Shop HelioLabs</Link>
        </div>
      </div>
    </article>
  );
}
