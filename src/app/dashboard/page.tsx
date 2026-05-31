"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  ShoppingBag,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

const stats = [
  {
    name: "Revenu Total",
    value: "12,450 €",
    change: "+12.5%",
    trend: "up",
    icon: TrendingUp,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    name: "Commandes",
    value: "156",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingBag,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
  {
    name: "Nouveaux Clients",
    value: "24",
    change: "-3.1%",
    trend: "down",
    icon: Users,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
  {
    name: "En attente",
    value: "12",
    change: "Normal",
    trend: "neutral",
    icon: Clock,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
  },
];

const recentOrders = [
  { id: "#ORD-7281", customer: "Alice Martin", service: "Nettoyage à sec", status: "En cours", date: "Il y a 2h" },
  { id: "#ORD-7280", customer: "Jean Pierre", service: "Lavage & Pliage", status: "Terminé", date: "Il y a 5h" },
  { id: "#ORD-7279", customer: "Sophie Bernard", service: "Repassage", status: "En attente", date: "Il y a 6h" },
  { id: "#ORD-7278", customer: "Marc Lefebvre", service: "Linge de maison", status: "Livré", date: "Il y a 1j" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Bonjour, Admin 👋</h1>
        <p className="text-gray-500">Voici ce qui se passe dans votre pressing aujourd&apos;hui.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                <stat.icon size={24} />
              </div>
              {stat.trend !== "neutral" && (
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                  stat.trend === "up" ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
                )}>
                  {stat.trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              )}
            </div>
            <p className="text-sm font-medium text-gray-500">{stat.name}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">Commandes Récentes</h2>
            <button className="text-blue-600 text-sm font-bold hover:underline">Voir tout</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-900 text-sm">{order.id}</td>
                    <td className="px-6 py-4 text-sm">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{order.service}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-extrabold uppercase px-2 py-1 rounded-lg",
                        order.status === "En cours" && "bg-blue-100 text-blue-600",
                        order.status === "Terminé" && "bg-green-100 text-green-600",
                        order.status === "En attente" && "bg-yellow-100 text-yellow-600",
                        order.status === "Livré" && "bg-gray-100 text-gray-600",
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity or Tips */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-6">Performance Hebdomadaire</h2>
          <div className="space-y-6">
             <p className="text-sm text-gray-500">Votre activité a augmenté de <span className="font-bold text-green-600">15%</span> par rapport à la semaine dernière. Excellent travail !</p>
             <div className="space-y-4">
               {[
                 { label: "Lundi", value: 80 },
                 { label: "Mardi", value: 65 },
                 { label: "Mercredi", value: 90 },
                 { label: "Jeudi", value: 45 },
                 { label: "Vendredi", value: 70 },
               ].map((day) => (
                 <div key={day.label} className="space-y-1">
                   <div className="flex justify-between text-xs font-bold">
                     <span>{day.label}</span>
                     <span>{day.value}%</span>
                   </div>
                   <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                     <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${day.value}%` }}
                        className="h-full bg-blue-600 rounded-full"
                     />
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to make cn available in this file without separate import if needed,
// but we have it in src/lib/utils.ts
import { cn } from "@/lib/utils";
