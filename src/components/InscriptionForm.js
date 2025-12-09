"use client";

import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from '@hookform/resolvers/yup';

// Schéma de validation
const schema = yup.object().shape({
  nom: yup.string().required("Nom requis").min(5, "Minimum 5 caractères"),
  cin: yup.string().required("CIN requis").matches(/^\d{8}$/, "CIN : 8 chiffres"),
  email: yup.string().required("Email requis").email("Email invalide"),
  password: yup.string().required("Mot de passe requis").min(6, "Minimum 6 caractères"),
  confirm: yup.string().oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre'),
  accept: yup.boolean().oneOf([true], 'Vous devez accepter les conditions')
});

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => alert("Inscription mock : " + JSON.stringify(data));

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md grid gap-5"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Inscription</h2>

        {/* Nom */}
        <div className="flex flex-col">
          <input
            {...register("nom")}
            placeholder="Nom"
            className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
              ${errors.nom ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
          />
          {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom.message}</p>}
        </div>

        {/* CIN */}
        <div className="flex flex-col">
          <input
            {...register("cin")}
            placeholder="CIN"
            className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
              ${errors.cin ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
          />
          {errors.cin && <p className="text-red-500 text-sm mt-1">{errors.cin.message}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <input
            {...register("email")}
            placeholder="Email"
            className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
              ${errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Mot de passe */}
        <div className="flex flex-col">
          <input
            type="password"
            {...register("password")}
            placeholder="Mot de passe"
            className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
              ${errors.password ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        {/* Confirmer mot de passe */}
        <div className="flex flex-col">
          <input
            type="password"
            {...register("confirm")}
            placeholder="Confirmer mot de passe"
            className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
              ${errors.confirm ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
          />
          {errors.confirm && <p className="text-red-500 text-sm mt-1">{errors.confirm.message}</p>}
        </div>

        {/* Acceptation des conditions */}
        <div className="flex items-center gap-2">
          <input type="checkbox" {...register("accept")} />
          <label>J'accepte les conditions</label>
        </div>
        {errors.accept && <p className="text-red-500 text-sm mt-1">{errors.accept.message}</p>}

        {/* Bouton */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl
                     shadow-lg hover:from-purple-600 hover:to-indigo-500 transform transition duration-300 hover:scale-105 font-semibold"
        >
          S'inscrire
        </button>
      </form>
    </div>
  );
}
