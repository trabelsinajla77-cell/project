// src/pages/Contact.js
import React from "react";
import ContactForm from "../../src/components/ContactForm";

const Contact = () => {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center mb-10">Contactez-nous</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Colonne 1 : Formulaire */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Envoyez un message</h2>
          <ContactForm />
        </div>

        {/* Colonne 2 : Informations de contact */}
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Adresse</h3>
            <p>123 Rue de l’Exemple, Tunis, Tunisie</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
            <p>71 234 567</p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p>contact@example.com</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Horaires</h3>
            <p>Lun - Ven, 9h - 18h</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
