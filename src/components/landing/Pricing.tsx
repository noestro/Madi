"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Standard",
    price: "29",
    description: "Parfait pour les célibataires et les besoins occasionnels.",
    features: [
      "5kg de linge par mois",
      "Lavage & Pliage inclus",
      "Livraison en 48h",
      "Soin standard",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "59",
    description: "Le meilleur choix pour les familles et les professionnels.",
    features: [
      "15kg de linge par mois",
      "Nettoyage à sec inclus (2 pièces)",
      "Livraison Express 24h",
      "Soin premium & repassage",
      "Collecte prioritaire",
    ],
    popular: true,
  },
  {
    name: "Illimité",
    price: "99",
    description: "Tranquillité d'esprit totale pour vos besoins quotidiens.",
    features: [
      "Linge illimité",
      "Tout type de nettoyage inclus",
      "Livraison Express 24h",
      "Soin expert & retouches",
      "Support dédié 24/7",
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-6"
          >
            Des tarifs transparents, adaptés à vos besoins
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            Choisissez le forfait qui vous convient ou payez à la pièce. Aucuns frais cachés.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.popular
                  ? "bg-white border-blue-600 shadow-2xl scale-105 z-10"
                  : "bg-white border-gray-100 shadow-xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Le plus populaire
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-500 mb-6 text-sm">{plan.description}</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-gray-900">{plan.price}€</span>
                <span className="text-gray-500">/mois</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-1 bg-blue-100 rounded-full p-0.5">
                      <Check size={14} className="text-blue-600" />
                    </div>
                    <span className="text-gray-600 text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                plan.popular
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}>
                Choisir ce plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
