import React from "react";
import Link from "next/link";
import { WashingMachine, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <WashingMachine className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-white">
              PressingPro
            </span>
          </Link>
          <p className="text-gray-400 leading-relaxed">
            Votre expert en soin du linge. Qualité premium, rapidité et service écologique pour tous vos vêtements.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
              <Mail size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
              <Phone size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
              <MapPin size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Liens Rapides</h3>
          <ul className="space-y-4">
            <li><Link href="#" className="hover:text-blue-500 transition-colors">Accueil</Link></li>
            <li><Link href="#services" className="hover:text-blue-500 transition-colors">Services</Link></li>
            <li><Link href="#pricing" className="hover:text-blue-500 transition-colors">Tarifs</Link></li>
            <li><Link href="#contact" className="hover:text-blue-500 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Nos Services</h3>
          <ul className="space-y-4">
            <li className="hover:text-blue-500 cursor-pointer">Nettoyage à sec</li>
            <li className="hover:text-blue-500 cursor-pointer">Lavage & Pliage</li>
            <li className="hover:text-blue-500 cursor-pointer">Repassage</li>
            <li className="hover:text-blue-500 cursor-pointer">Soin du cuir</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Nous Contacter</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="text-blue-500 mt-1" size={20} />
              <span>123 Avenue de la Mode, 75001 Paris, France</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-blue-500" size={20} />
              <span>+33 1 23 45 67 89</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-blue-500" size={20} />
              <span>contact@pressingpro.fr</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} PressingPro. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
