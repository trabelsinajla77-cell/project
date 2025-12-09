// src/components/BlogPostCard.js
import Link from "next/link";

export default function BlogPostCard({ post }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition">
      <img
        src={post.image}
        alt={post.titre}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{post.titre}</h2>
        <p className="text-gray-600 mb-4">{post.extrait}</p>
        <Link
          href={`/blog/${post.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Lire plus
        </Link>
      </div>
    </div>
  );
}
