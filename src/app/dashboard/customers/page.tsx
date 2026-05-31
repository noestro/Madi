"use client";

import React from "react";
import {
  Plus,
  Search,
  Mail,
  Phone,
  MoreVertical
} from "lucide-react";

const customers = [
  { id: 1, name: "Alice Martin", email: "alice.m@example.com", phone: "+33 6 12 34 56 78", orders: 12, spent: "450.00 €", lastOrder: "Il y a 2j" },
  { id: 2, name: "Jean Pierre", email: "j.pierre@example.com", phone: "+33 6 23 45 67 89", orders: 5, spent: "125.50 €", lastOrder: "Il y a 5j" },
  { id: 3, name: "Sophie Bernard", email: "s.bernard@example.com", phone: "+33 6 34 56 78 90", orders: 8, spent: "210.00 €", lastOrder: "Il y a 6j" },
  { id: 4, name: "Marc Lefebvre", email: "m.lefebvre@example.com", phone: "+33 6 45 67 89 01", orders: 15, spent: "689.00 €", lastOrder: "Il y a 1j" },
  { id: 5, name: "Julie Dubois", email: "j.dubois@example.com", phone: "+33 6 56 78 90 12", orders: 3, spent: "75.00 €", lastOrder: "Il y a 1sem" },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Clients</h1>
          <p className="text-gray-500">Gérez votre base de clients et leurs historiques.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          <Plus size={20} />
          Ajouter un client
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Rechercher un client par nom, email ou téléphone..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.map((customer) => (
          <div key={customer.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                {customer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{customer.name}</h3>
                <p className="text-sm text-gray-500 font-medium flex items-center gap-1">
                  ID: #{customer.id.toString().padStart(4, '0')}
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={16} className="text-gray-400" />
                {customer.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={16} className="text-gray-400" />
                {customer.phone}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
              <div>
                <p className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider">Commandes</p>
                <p className="font-bold text-gray-900">{customer.orders}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider">Total Dépensé</p>
                <p className="font-bold text-blue-600">{customer.spent}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between text-xs">
              <span className="text-gray-400">Dernière commande</span>
              <span className="font-bold text-gray-600">{customer.lastOrder}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
