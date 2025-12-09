"use client";

import React from "react";
import Link from "next/link";
import { produits } from "../data/produits";

const ProduitList = () => {
  if (!produits || produits.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        Aucun produit disponible.
      </div>
    );
  }

  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
        Nos Produits
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {produits.map((p) => (
          <Link
            key={p.id}
            href={`/produits/${p.id}`}
            className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition duration-300"
          >
            <div className="w-full h-48 overflow-hidden rounded-t-2xl">
              <img
                src={p.image}
                alt={p.nom}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-48">
              <div>
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{p.nom}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">{p.description}</p>
              </div>
              <div className="mt-auto">
                <span className="inline-block bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full">
                  {p.prix} TND
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProduitList;
