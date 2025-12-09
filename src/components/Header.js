"use client";

import Link from "next/link";
import NavBar from "./NavBar";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 border-b sticky top-0 z-40 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        {/* Nom du site + mini-slogan */}
        <div className="text-center flex flex-col items-center">
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Poppins' }}>
            TechStore
          </h1>
          <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            High-Tech & Innovation
          </span>
        </div>

        {/* Navigation + icône panier */}
        <div className="flex items-center gap-6">
          <NavBar />
          <Link href="/produits">
            <FaShoppingCart className="text-gray-700 dark:text-gray-200 text-xl hover:text-indigo-500 transition-colors duration-300" />
          </Link>
        </div>
      </div>
    </header>
  );
}
