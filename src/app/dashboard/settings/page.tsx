"use client";

import React from "react";
import { Settings as SettingsIcon, Bell, Shield, CreditCard, User } from "lucide-react";

const sections = [
  { name: "Profil", icon: User, description: "Gérez vos informations personnelles et votre compte." },
  { name: "Notifications", icon: Bell, description: "Configurez comment vous recevez les alertes de commandes." },
  { name: "Sécurité", icon: Shield, description: "Changez votre mot de passe et sécurisez votre compte." },
  { name: "Paiements", icon: CreditCard, description: "Gérez vos méthodes de paiement et factures." },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Paramètres</h1>
        <p className="text-gray-500">Gérez les préférences de votre application.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div key={section.name} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <section.icon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{section.name}</h3>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{section.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
