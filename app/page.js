"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white px-6">
      
      {/* Bannière */}
      <section className="text-center max-w-3xl">
        <h1 className="text-5xl font-bold mb-6">
          Bienvenue chez <span className="text-yellow-300">TechStore</span>
        </h1>
        <p className="text-lg mb-8">
          Découvrez les meilleurs produits technologiques au meilleur prix
        </p>
      </section>

      {/* Boutons */}
      <div className="flex flex-col sm:flex-row gap-6">
        <Link href="/produits">
          <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-200 transition">
            Produits
          </button>
        </Link>
        <Link href="/inscription">
          <button className="px-8 py-4 bg-yellow-300 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition">
            S’inscrire
          </button>
        </Link>
      </div>

      {/* Image / illustration en bas de page (optionnel) */}
      <div className="mt-12">
        <img
          src="/images/banner-tech.png" // mettre votre image dans /public/images
          alt="Univers High-Tech"
          className="w-full max-w-4xl rounded-xl shadow-lg"
        />
      </div>
    </main>
  );
}
