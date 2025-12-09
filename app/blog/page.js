"use client";

import { blogPosts } from "../../src/data/blogPosts";
import BlogPostCard from "../../src/components/BlogPostCard";

export default function BlogPage() {
  return (
    <section className="container px-6 py-12 mx-auto">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
