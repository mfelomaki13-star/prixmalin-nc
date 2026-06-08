"use client";

import { useState } from "react";
import { User, Mail, MapPin, Bell, Shield, CreditCard, LogOut, Camera, Check, Zap } from "lucide-react";

const sectors = ["Grand Nouméa", "Dumbéa", "Päita", "Mont-Dore", "Bourail", "Koné", "Autre"];

export default function ProfilPage() {
  const [profile, setProfile] = useState({
    firstName: "Malone",
    lastName: "Dupont",
    email: "malone@example.com",
    sector: "Grand Nouméa",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    weekly: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <User size={24} className="text-green-500" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Mon profil</h1>
            <p className="text-gray-500 text-sm">Gérez vos informations et préférences</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Avatar + plan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-5">
          <div className="relative">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
              {profile.firstName[0]}{profile.lastName[0]}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center shadow-md hover:bg-green-600 transition-colors">
              <Camera size={12} className="text-white" />
            </button>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-sm text-gray-500">{profile.email}</p>
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-medium border border-green-200">
            <Zap size={14} />
            Plan Premium
          </div>
        </div>

        {/* Personal info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User size={18} className="text-green-500" />
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Informations personnelles</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Prénom</label>
              <input
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Nom</label>
              <input
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block flex gap-1 items-center">
                <Mail size={12} />
                Email
              </label>
              <input
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                type="email"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block flex gap-1 items-center">
                <MapPin size={12} />
                Secteur géographique
              </label>
              <select
                value={profile.sector}
                onChange={(e) => setProfile({ ...profile, sector: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 bg-white"
              >
                {sectors.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={handleSave}
            className={`mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              saved ? "bg-green-100 text-green-700" : "bg-green-500 hover:bg-green-600 text-white"
            }`}
          >
            {saved ? <><Check size={14} /> Sauvegardé</> : "Sauvegarder"}
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Bell size={18} className="text-green-500" />
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Notifications</h2>
          </div>
          <div className="space-y-4">
            {[
              { key: "email", label: "Alertes par email", desc: "Recevez vos alertes de prix par email" },
              { key: "push", label: "Notifications push", desc: "Notifications dans le navigateur" },
              { key: "sms", label: "Alertes SMS", desc: "Disponible avec le plan VIP" },
              { key: "weekly", label: "Rapport hebdomadaire", desc: "Résumé de vos économies chaque semaine" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
                <button
                  onClick={() => setNotifications({ ...notifications, [key]: !notifications[key as keyof typeof notifications] })}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    notifications[key as keyof typeof notifications] ? "bg-green-500" : "bg-gray-200"
                  }`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    notifications[key as keyof typeof notifications] ? "translate-x-6" : "translate-x-1"
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <CreditCard size={18} className="text-green-500" />
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Abonnement</h2>
          </div>
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200 mb-4">
            <div>
              <p className="font-semibold text-green-800">Plan Premium</p>
              <p className="text-sm text-green-600">890 XPF / mois — Renouvellement le 1er juillet 2024</p>
            </div>
            <Zap size={20} className="text-green-500" />
          </div>
          <div className="flex gap-3">
            <a href="/abonnements" className="text-sm text-green-600 hover:underline font-medium">Changer de plan</a>
            <span className="text-gray-300">|</span>
            <button className="text-sm text-red-500 hover:underline">Annuler l&apos;abonnement</button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Shield size={18} className="text-green-500" />
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Sécurité</h2>
          </div>
          <button className="text-sm text-gray-600 hover:text-gray-900 font-medium border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Changer le mot de passe
          </button>
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-100 text-red-500 hover:bg-red-50 transition-colors text-sm font-medium">
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
