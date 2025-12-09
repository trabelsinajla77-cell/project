"use client";
// src/components/ContactForm.js
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Schéma de validation
const schema = yup.object().shape({
  name: yup.string().required("Nom requis").min(4, "Minimum 4 caractères"),
  email: yup.string().required("Email requis").email("Email invalide"),
  telephone: yup
    .string()
    .required("Téléphone requis")
    .matches(/^\d{8}$/, "Doit contenir exactement 8 chiffres"),
  message: yup.string().required("Message requis").max(30, "Maximum 30 caractères"),
});

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire soumis :", data);
    alert("Message envoyé !");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input
          {...register("name")}
          placeholder="Nom"
          className="border p-2 w-full rounded"
        />
        <p className="text-red-600">{errors.name?.message}</p>
      </div>

      <div>
        <input
          {...register("email")}
          placeholder="Email"
          className="border p-2 w-full rounded"
        />
        <p className="text-red-600">{errors.email?.message}</p>
      </div>

      <div>
        <input
          {...register("telephone")}
          placeholder="Téléphone"
          className="border p-2 w-full rounded"
        />
        <p className="text-red-600">{errors.telephone?.message}</p>
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Message"
          className="border p-2 w-full rounded"
        />
        <p className="text-red-600">{errors.message?.message}</p>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Envoyer
      </button>
    </form>
  );
};

export default ContactForm;
