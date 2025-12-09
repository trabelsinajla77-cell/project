"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "../../../src/data/blogPosts";
import { FaArrowLeft } from "react-icons/fa";

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="flex justify-center items-center h-screen text-red-600 font-semibold text-lg">
        Article non trouvé
      </div>
    );
  }

  return (
    <section className="container mx-auto px-6 py-12">
      {/* Bouton Retour type pill */}
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-5 py-2 rounded-full shadow-md
                   hover:bg-indigo-500 hover:text-white hover:shadow-lg hover:scale-105 transition transform duration-300 font-medium"
      >
        <FaArrowLeft className="text-sm" />
        Retour au blog
      </Link>

      {/* Contenu de l'article */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden md:flex md:gap-8">
        <img
          src={post.image}
          alt={post.titre}
          className="w-full md:w-1/2 h-64 md:h-auto object-cover"
        />

        <div className="p-6 md:p-8 md:flex-1">
          <h1 className="text-4xl font-bold mb-3">{post.titre}</h1>
          <p className="text-gray-400 text-sm mb-6">{post.date}</p>
          <div className="prose max-w-none text-gray-700">
            {post.contenu}
          </div>
        </div>
      </div>
    </section>
  );
}
