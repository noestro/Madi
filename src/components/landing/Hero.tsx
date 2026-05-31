"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-indigo-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Star size={16} fill="currentColor" />
            <span>N°1 du pressing à domicile</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Vos vêtements méritent le <span className="text-blue-600">meilleur soin</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
            Libérez-vous de la corvée du linge. Nous collectons, nettoyons et livrons vos vêtements en 24h, avec une qualité irréprochable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
            >
              Commander maintenant
              <ArrowRight size={20} />
            </Link>
            <Link
              href="#services"
              className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg border-2 border-gray-100 hover:border-blue-600 transition-all flex items-center justify-center"
            >
              Voir nos services
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-8 border-t border-gray-100 pt-10">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900">15k+</span>
              <span className="text-sm text-gray-500 font-medium">Clients Satisfaits</span>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900">24h</span>
              <span className="text-sm text-gray-500 font-medium">Délai Express</span>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900">100%</span>
              <span className="text-sm text-gray-500 font-medium">Éco-responsable</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
             {/* Using a placeholder for the hero image */}
            <div className="w-full aspect-square bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center p-12">
               <div className="relative w-full h-full bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 flex items-center justify-center">
                  <div className="text-white text-center">
                    <ShieldCheck size={120} className="mx-auto mb-4 opacity-80" />
                    <p className="text-2xl font-bold italic">Qualité Garantie</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden lg:block"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <Clock className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Livraison</p>
                <p className="font-bold">Aujourd&apos;hui 18:00</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden lg:block"
          >
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <Star className="text-yellow-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Avis Client</p>
                <p className="font-bold">5.0 / 5.0</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
