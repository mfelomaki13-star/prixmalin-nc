"use client";

import { BarChart2, TrendingDown, ShoppingCart, Bell, ArrowUp, ArrowDown } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const priceHistory = [
  { mois: "Jan", lait: 310, pain: 370, oeufs: 720 },
  { mois: "Fév", lait: 300, pain: 355, oeufs: 710 },
  { mois: "Mar", lait: 295, pain: 350, oeufs: 700 },
  { mois: "Avr", lait: 290, pain: 345, oeufs: 690 },
  { mois: "Mai", lait: 280, pain: 340, oeufs: 680 },
  { mois: "Juin", lait: 275, pain: 335, oeufs: 650 },
];

const storeComparison = [
  { store: "Carrefour", total: 12400 },
  { store: "Casino", total: 11800 },
  { store: "Géant", total: 13200 },
  { store: "Leader", total: 11200 },
  { store: "Jumbo", total: 12100 },
  { store: "Hyper U", total: 12600 },
];

const savings = [
  { mois: "Jan", économies: 2100 },
  { mois: "Fév", économies: 3400 },
  { mois: "Mar", économies: 2800 },
  { mois: "Avr", économies: 4200 },
  { mois: "Mai", économies: 5100 },
  { mois: "Juin", économies: 6800 },
];

const stats = [
  { label: "Économies ce mois", value: "6 800 XPF", change: "+33%", up: true, icon: TrendingDown, color: "bg-green-50 text-green-600" },
  { label: "Produits suivis", value: "24", change: "+4", up: true, icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
  { label: "Alertes actives", value: "8", change: "-1", up: false, icon: Bell, color: "bg-orange-50 text-orange-600" },
  { label: "Comparaisons", value: "142", change: "+28", up: true, icon: BarChart2, color: "bg-purple-50 text-purple-600" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <BarChart2 size={24} className="text-green-500" />
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Tableau de bord</h1>
          </div>
          <p className="text-gray-500 text-sm">Visualisez vos économies et l&apos;évolution des prix</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, change, up, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>{value}</div>
              <div className="text-xs text-gray-500 mb-2">{label}</div>
              <div className={`flex items-center gap-1 text-xs font-medium ${up ? "text-green-600" : "text-red-500"}`}>
                {up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {change} vs mois dernier
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Price history */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
              Évolution des prix
            </h2>
            <p className="text-xs text-gray-400 mb-5">6 derniers mois — produits suivis</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={priceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v) => [`${v} XPF`]} />
                <Legend />
                <Line type="monotone" dataKey="lait" stroke="#22c55e" strokeWidth={2} dot={false} name="Lait 1L" />
                <Line type="monotone" dataKey="pain" stroke="#3b82f6" strokeWidth={2} dot={false} name="Pain de mie" />
                <Line type="monotone" dataKey="oeufs" stroke="#f59e0b" strokeWidth={2} dot={false} name="Œufs x12" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Store comparison */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
              Comparaison par magasin
            </h2>
            <p className="text-xs text-gray-400 mb-5">Panier type de 20 produits (XPF)</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={storeComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="store" tick={{ fontSize: 11 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v) => [`${v} XPF`]} />
                <Bar dataKey="total" fill="#22c55e" radius={[6, 6, 0, 0]} name="Total panier" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            Mes économies mensuelles
          </h2>
          <p className="text-xs text-gray-400 mb-5">Économies réalisées grâce aux comparaisons PrixMalin NC</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={savings}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(v) => [`${v} XPF`]} />
              <Bar dataKey="économies" fill="#86efac" radius={[6, 6, 0, 0]} name="Économies" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Best stores */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Classement des magasins (panier type)
          </h2>
          <div className="space-y-3">
            {storeComparison
              .sort((a, b) => a.total - b.total)
              .map((store, i) => (
                <div key={store.store} className="flex items-center gap-4">
                  <span className={`text-sm font-bold w-6 ${i === 0 ? "text-green-600" : "text-gray-400"}`}>#{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className={`font-medium ${i === 0 ? "text-green-700" : "text-gray-700"}`}>{store.store}</span>
                      <span className="text-gray-600 font-medium">{store.total.toLocaleString()} XPF</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${i === 0 ? "bg-green-500" : "bg-gray-300"}`}
                        style={{ width: `${(store.total / 13200) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
