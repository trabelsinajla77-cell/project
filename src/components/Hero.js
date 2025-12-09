"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full pt-32 pb-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white text-center relative overflow-hidden">
      
      {/* Texte principal */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
        Découvrez <br />
        <span className="text-yellow-300">les meilleurs produits technologiques</span> <br />
        <span className="text-white/90 text-xl md:text-2xl font-normal">au meilleur prix, sélectionnés pour vous.</span>
      </h1>

      {/* Bouton CTA */}
      <Link href="/produits" className="inline-block mt-10 px-8 md:px-12 py-4 bg-yellow-300 text-gray-900 font-bold rounded-xl shadow-lg hover:bg-white hover:text-yellow-500 transition transform hover:-translate-y-1 hover:scale-105 duration-300">
        Commencer maintenant
      </Link>

      {/* Décoration d’arrière-plan */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('/images/hero-bg.png')] bg-cover bg-center pointer-events-none"></div>
    </section>
  );
}
