"use client";

import ProduitCard from "./ProduitCard";
import { useEffect, useState } from "react";

export default function ProduitList({ produits }) {
  // Sécurisation anti-erreur
  const items = Array.isArray(produits) ? produits : [];

  const [visible, setVisible] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(items.map((_, i) => i));
    }, 100);

    return () => clearTimeout(timer);
  }, [items]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 py-6">
      {items.map((p, index) => (
        <div
          key={p.id}
          className={`
            transform transition-all duration-500 
            ${visible.includes(index)
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
            }
          `}
        >
          <ProduitCard produit={p} />
        </div>
      ))}
    </div>
  );
}
