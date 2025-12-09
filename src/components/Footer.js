"use client";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t mt-12">
      <div className="container px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Section Marque */}
        <div>
          <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">TechStore</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">© 2025 TechStore. Tous droits réservés.</p>
        </div>

        {/* Liens */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Liens utiles</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li>
              <Link href="/" className="hover:text-blue-600 transition">Accueil</Link>
            </li>
            <li>
              <Link href="/produits" className="hover:text-blue-600 transition">Produits</Link>
            </li>
            <li>
              <Link href="/inscription" className="hover:text-blue-600 transition">Inscription</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact & Réseaux */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Contact</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">contact@techstore.test</p>
          <div className="flex gap-4 mt-3 text-gray-600 dark:text-gray-300">
            <a href="#" className="hover:text-blue-600 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-pink-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-400 transition"><FaTwitter /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
