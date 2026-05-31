"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wind,
  Droplets,
  Sparkles,
  Truck,
  Shirt,
  Briefcase
} from "lucide-react";

const services = [
  {
    title: "Nettoyage à Sec",
    description: "Un traitement délicat pour vos vêtements les plus précieux : costumes, robes de soirée et soieries.",
    icon: Wind,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Lavage & Pliage",
    description: "Votre linge quotidien lavé avec soin, séché et plié parfaitement, prêt à être rangé.",
    icon: Droplets,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Repassage Professionnel",
    description: "Éliminez tous les plis. Un repassage à la main pour une finition impeccable.",
    icon: Sparkles,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Collecte & Livraison",
    description: "Nous venons chez vous ou à votre bureau pour récupérer et livrer votre linge.",
    icon: Truck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Soin du Linge de Maison",
    description: "Draps, couettes, rideaux... redonnez de la fraîcheur à tout votre intérieur.",
    icon: Shirt,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Service Entreprise",
    description: "Des solutions adaptées pour les uniformes et le linge professionnel de votre société.",
    icon: Briefcase,
    color: "bg-gray-100 text-gray-800",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-6"
          >
            Des services complets pour tous vos besoins
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            Nous combinons techniques traditionnelles et technologies modernes pour offrir le meilleur soin possible à vos textiles.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
