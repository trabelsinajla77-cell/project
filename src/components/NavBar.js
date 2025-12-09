"use client";

import Link from "next/link";
import { FaLaptop, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-gray-800 dark:text-white">
          <FaLaptop className="text-2xl" />
          <span className="text-xl font-bold" style={{ fontFamily: 'Poppins' }}>TechStore</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition duration-300">
            Accueil
          </Link>
          <Link href="/produits" className="text-gray-700 dark:text-gray-200 font-medium hover:text-green-600 transition duration-300">
            Produits
          </Link>
          <Link href="/contact" className="text-gray-700 dark:text-gray-200 font-medium hover:text-purple-600 transition duration-300">
            Contact
          </Link>
          <Link href="/blog" className="text-gray-700 dark:text-gray-200 font-medium hover:text-pink-600 transition duration-300">
            Blog
          </Link>
          <Link href="/inscription">
            <button className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 hover:scale-105 transition transform duration-300">
              S'inscrire
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-800 dark:text-white text-2xl">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-md px-6 py-4 space-y-4">
          <Link href="/" className="block text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition duration-300">
            Accueil
          </Link>
          <Link href="/produits" className="block text-gray-700 dark:text-gray-200 font-medium hover:text-green-600 transition duration-300">
            Produits
          </Link>
          <Link href="/contact" className="block text-gray-700 dark:text-gray-200 font-medium hover:text-purple-600 transition duration-300">
            Contact
          </Link>
          <Link href="/blog" className="block text-gray-700 dark:text-gray-200 font-medium hover:text-pink-600 transition duration-300">
            Blog
          </Link>
          <Link href="/inscription" className="block">
            <button className="w-full px-5 py-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 hover:scale-105 transition transform duration-300">
              S'inscrire
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
