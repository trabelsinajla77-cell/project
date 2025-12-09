"use client";

import { useParams } from "next/navigation";
import { produits } from "../../../src/data/produits";

export default function ProduitDetail() {
  const { id } = useParams();
  const produit = produits.find((p) => p.id === Number(id));

  if (!produit) {
    return (
      <div className="flex justify-center items-center h-screen text-red-600 font-semibold text-lg">
        Produit non trouvé
      </div>
    );
  }

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden md:flex md:gap-8">
        {/* IMAGE */}
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full md:w-1/2 h-80 md:h-auto object-cover rounded-lg"
        />

        {/* DETAILS */}
        <div className="p-6 md:p-8 md:flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-4">{produit.nom}</h1>
            <p className="text-gray-600 mb-6">{produit.description}</p>
          </div>

          <aside className="bg-gray-50 p-6 rounded-xl shadow-inner mt-4 md:mt-0">
            <div className="text-gray-500 mb-1">Prix</div>
            <div className="text-2xl font-bold mb-4">{produit.prix} TND</div>

           <button
  className="w-full py-3 rounded-lg font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 shadow-lg transform transition duration-300 hover:scale-105"
  onClick={() => alert("Commande confirmée")}
>
  Acheter
</button>
          </aside>
        </div>
      </div>
    </section>
  );
}
