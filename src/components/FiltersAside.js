"use client";
import { useState, useEffect } from "react";
import { produits } from "../data/produits";

export default function FiltersAside({ onFilterChange }) {
  const [open, setOpen] = useState(true);

  // Génération dynamique des catégories et marques
  const categories = Array.from(new Set(produits.map((p) => p.categorie)));
  const brands = Array.from(new Set(produits.map((p) => p.brand).filter(Boolean)));

  const [selected, setSelected] = useState({
    category: [],
    brand: [],
    stock: "",
    price: Math.max(...produits.map((p) => p.prix)), // max prix des produits
  });

  const updateFilter = (type, value) => {
    const newFilters = { ...selected };

    if (type === "category" || type === "brand") {
      newFilters[type] = newFilters[type].includes(value)
        ? newFilters[type].filter((i) => i !== value)
        : [...newFilters[type], value];
    } else {
      newFilters[type] = value;
    }

    setSelected(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <aside className={`bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6 transform transition-all duration-500 ${open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Filtres</h2>
        <button onClick={() => setOpen(!open)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-lg">{open ? "▾" : "▸"}</button>
      </div>

      {open && (
        <div className="space-y-6">
          {/* CATEGORIES */}
          <div>
            <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Catégories</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="accent-blue-500 w-4 h-4" onChange={() => updateFilter("category", cat)} checked={selected.category.includes(cat)} />
                  <span className="text-gray-700 dark:text-gray-200">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* MARQUES */}
          <div>
            <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Marques</h3>
            <div className="space-y-2">
              {brands.map((b) => (
                <label key={b} className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="accent-blue-500 w-4 h-4" onChange={() => updateFilter("brand", b)} checked={selected.brand.includes(b)} />
                  <span className="text-gray-700 dark:text-gray-200">{b}</span>
                </label>
              ))}
            </div>
          </div>

          {/* STOCK */}
          <div>
            <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Stock</h3>
            <select className="w-full p-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200" value={selected.stock} onChange={(e) => updateFilter("stock", e.target.value)}>
              <option value="">Tous</option>
              <option value="in">En stock</option>
              <option value="out">Rupture</option>
            </select>
          </div>

          {/* PRIX */}
          <div>
            <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Prix</h3>
            <input type="range" min="0" max={Math.max(...produits.map((p) => p.prix))} value={selected.price} className="w-full accent-blue-500" onChange={(e) => updateFilter("price", Number(e.target.value))} />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Jusqu’à : {selected.price} TND</p>
          </div>
        </div>
      )}
    </aside>
  );
}
