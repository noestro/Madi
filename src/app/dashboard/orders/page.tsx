"use client";

import React from "react";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit2,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";

const orders = [
  { id: "#ORD-7281", customer: "Alice Martin", service: "Nettoyage à sec", amount: "45.00 €", status: "En cours", date: "24 Mai 2024" },
  { id: "#ORD-7280", customer: "Jean Pierre", service: "Lavage & Pliage", amount: "22.50 €", status: "Terminé", date: "23 Mai 2024" },
  { id: "#ORD-7279", customer: "Sophie Bernard", service: "Repassage", amount: "15.00 €", status: "En attente", date: "23 Mai 2024" },
  { id: "#ORD-7278", customer: "Marc Lefebvre", service: "Linge de maison", amount: "89.00 €", status: "Livré", date: "22 Mai 2024" },
  { id: "#ORD-7277", customer: "Julie Dubois", service: "Nettoyage à sec", amount: "35.00 €", status: "Terminé", date: "21 Mai 2024" },
  { id: "#ORD-7276", customer: "Thomas Petit", service: "Lavage & Pliage", amount: "18.00 €", status: "Livré", date: "20 Mai 2024" },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Commandes</h1>
          <p className="text-gray-500">Gérez et suivez toutes les commandes de vos clients.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          <Plus size={20} />
          Nouvelle commande
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher par ID ou client..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold text-gray-600 flex items-center gap-2 hover:bg-gray-100 transition-all">
            <Filter size={18} />
            Filtres
          </button>
          <select className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
            <option>Tous les statuts</option>
            <option>En attente</option>
            <option>En cours</option>
            <option>Terminé</option>
            <option>Livré</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID Commande</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Montant</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-900 text-sm">{order.id}</td>
                  <td className="px-6 py-4 text-sm font-medium">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{order.service}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">{order.amount}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg",
                      order.status === "En cours" && "bg-blue-100 text-blue-600",
                      order.status === "Terminé" && "bg-green-100 text-green-600",
                      order.status === "En attente" && "bg-yellow-100 text-yellow-600",
                      order.status === "Livré" && "bg-gray-100 text-gray-600",
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{order.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">Affichage de 1 à 6 sur 248 commandes</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-400 hover:bg-gray-50 transition-all cursor-not-allowed" disabled>Précédent</button>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );
}
