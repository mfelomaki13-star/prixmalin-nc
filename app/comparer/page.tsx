"use client";

import { useState } from "react";
import { Plus, X, ShoppingCart, MapPin, Search, TrendingDown, ChevronDown } from "lucide-react";

const sectors = ["Tous les secteurs", "Grand Nouméa", "Dumbéa", "Päita", "Mont-Dore", "Bourail", "Koné"];

const stores: Record<string, { name: string; color: string; bg: string }> = {
  carrefour: { name: "Carrefour", color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
  casino: { name: "Casino", color: "text-red-700", bg: "bg-red-50 border-red-200" },
  geant: { name: "Géant", color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  leader: { name: "Leader Price", color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
  jumbo: { name: "Jumbo Score", color: "text-purple-700", bg: "bg-purple-50 border-purple-200" },
  hyperu: { name: "Hyper U", color: "text-green-700", bg: "bg-green-50 border-green-200" },
};

const mockProducts = [
  {
    name: "Lait demi-écrémé 1L",
    category: "Produits laitiers",
    prices: { carrefour: 290, casino: 275, geant: 310, leader: 260, jumbo: 285, hyperu: 295 },
  },
  {
    name: "Pain de mie complet",
    category: "Boulangerie",
    prices: { carrefour: 350, casino: 340, geant: 365, leader: 320, jumbo: 355, hyperu: 345 },
  },
  {
    name: "Œufs x12",
    category: "Produits frais",
    prices: { carrefour: 680, casino: 650, geant: 720, leader: 640, jumbo: 695, hyperu: 670 },
  },
  {
    name: "Beurre 250g",
    category: "Produits laitiers",
    prices: { carrefour: 420, casino: 410, geant: 445, leader: 400, jumbo: 430, hyperu: 415 },
  },
];

export default function ComparerPage() {
  const [sector, setSector] = useState("Tous les secteurs");
  const [search, setSearch] = useState("");
  const [list, setList] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addItem = () => {
    if (input.trim() && !list.includes(input.trim())) {
      setList([...list, input.trim()]);
      setInput("");
    }
  };

  const filtered = mockProducts.filter(
    (p) =>
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const getBestPrice = (prices: Record<string, number>) => Math.min(...Object.values(prices));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart size={24} className="text-green-500" />
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>
              Comparer les prix
            </h1>
          </div>
          <p className="text-gray-500">Comparez les prix de vos produits dans tous les supermarchés</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar: Ma liste */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-20">
              <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
                Ma liste de courses
              </h2>
              <div className="flex gap-2 mb-4">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addItem()}
                  placeholder="Ajouter un produit..."
                  className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-green-400"
                />
                <button onClick={addItem} className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              {list.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-4">Votre liste est vide</p>
              ) : (
                <ul className="space-y-2">
                  {list.map((item) => (
                    <li key={item} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg text-sm">
                      <span className="text-gray-700">{item}</span>
                      <button onClick={() => setList(list.filter((i) => i !== item))} className="text-gray-400 hover:text-red-500 transition-colors">
                        <X size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* Sector filter */}
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={14} className="text-green-500" />
                  <span className="text-sm font-medium text-gray-700">Secteur</span>
                </div>
                <div className="relative">
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg appearance-none focus:outline-none focus:border-green-400 bg-white"
                  >
                    {sectors.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Main: Products */}
          <div className="lg:col-span-3 space-y-4">
            {/* Search */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-green-400 text-sm"
              />
            </div>

            {/* Products */}
            {filtered.map((product) => {
              const best = getBestPrice(product.prices);
              return (
                <div key={product.name} className="bg-white rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{product.name}</h3>
                      <span className="text-xs text-gray-400">{product.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                      <TrendingDown size={14} />
                      Meilleur prix: {best} XPF
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.entries(product.prices).map(([storeKey, price]) => {
                      const store = stores[storeKey];
                      const isBest = price === best;
                      return (
                        <div
                          key={storeKey}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl border text-sm ${
                            isBest ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-100"
                          }`}
                        >
                          <span className={`font-medium ${isBest ? "text-green-700" : "text-gray-600"}`}>{store.name}</span>
                          <span className={`font-bold ${isBest ? "text-green-600" : "text-gray-700"}`}>{price} XPF</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
