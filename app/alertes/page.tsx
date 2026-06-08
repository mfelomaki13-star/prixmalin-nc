"use client";

import { useState } from "react";
import { Bell, Plus, Trash2, TrendingDown, Check } from "lucide-react";

type Alert = {
  id: number;
  product: string;
  store: string;
  targetPrice: number;
  currentPrice: number;
  active: boolean;
  triggered: boolean;
};

const initialAlerts: Alert[] = [
  { id: 1, product: "Lait demi-écrémé 1L", store: "Tous les magasins", targetPrice: 250, currentPrice: 275, active: true, triggered: false },
  { id: 2, product: "Beurre 250g", store: "Carrefour", targetPrice: 400, currentPrice: 420, active: true, triggered: false },
  { id: 3, product: "Œufs x12", store: "Leader Price", targetPrice: 630, currentPrice: 640, active: false, triggered: true },
];

const stores = ["Tous les magasins", "Carrefour", "Casino", "Géant", "Leader Price", "Jumbo Score", "Hyper U"];

export default function AlertesPage() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ product: "", store: "Tous les magasins", targetPrice: "" });

  const addAlert = () => {
    if (!form.product || !form.targetPrice) return;
    const newAlert: Alert = {
      id: Date.now(),
      product: form.product,
      store: form.store,
      targetPrice: Number(form.targetPrice),
      currentPrice: Number(form.targetPrice) + 50,
      active: true,
      triggered: false,
    };
    setAlerts([newAlert, ...alerts]);
    setForm({ product: "", store: "Tous les magasins", targetPrice: "" });
    setShowForm(false);
  };

  const deleteAlert = (id: number) => setAlerts(alerts.filter((a) => a.id !== id));
  const toggleAlert = (id: number) =>
    setAlerts(alerts.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));

  const active = alerts.filter((a) => a.active && !a.triggered);
  const triggered = alerts.filter((a) => a.triggered);
  const inactive = alerts.filter((a) => !a.active && !a.triggered);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Bell size={24} className="text-green-500" />
              <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Alertes de prix</h1>
            </div>
            <p className="text-gray-500 text-sm">Soyez notifié dès qu&#39;un prix baisse</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <Plus size={16} />
            Nouvelle alerte
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-green-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Créer une alerte
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Produit</label>
                <input
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  placeholder="Ex: Lait demi-écrémé"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Magasin</label>
                <select
                  value={form.store}
                  onChange={(e) => setForm({ ...form, store: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400 bg-white"
                >
                  {stores.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Prix cible (XPF)</label>
                <input
                  type="number"
                  value={form.targetPrice}
                  onChange={(e) => setForm({ ...form, targetPrice: e.target.value })}
                  placeholder="Ex: 250"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={addAlert} className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors">
                Créer l&#39;alerte
              </button>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700 text-sm px-3 py-2">
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Triggered */}
        {triggered.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Alertes déclenchées ({triggered.length})
            </h2>
            <div className="space-y-3">
              {triggered.map((alert) => (
                <AlertCard key={alert.id} alert={alert} onDelete={deleteAlert} onToggle={toggleAlert} />
              ))}
            </div>
          </div>
        )}

        {/* Active */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Alertes actives ({active.length})
          </h2>
          {active.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
              <Bell size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Aucune alerte active</p>
            </div>
          ) : (
            <div className="space-y-3">
              {active.map((alert) => (
                <AlertCard key={alert.id} alert={alert} onDelete={deleteAlert} onToggle={toggleAlert} />
              ))}
            </div>
          )}
        </div>

        {/* Inactive */}
        {inactive.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Alertes pausées ({inactive.length})
            </h2>
            <div className="space-y-3">
              {inactive.map((alert) => (
                <AlertCard key={alert.id} alert={alert} onDelete={deleteAlert} onToggle={toggleAlert} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AlertCard({ alert, onDelete, onToggle }: { alert: Alert; onDelete: (id: number) => void; onToggle: (id: number) => void }) {
  const savings = alert.currentPrice - alert.targetPrice;
  const pct = Math.round((savings / alert.currentPrice) * 100);

  return (
    <div className={`bg-white rounded-2xl border p-5 flex items-center justify-between gap-4 ${
      alert.triggered ? "border-green-200" : alert.active ? "border-gray-100" : "border-gray-100 opacity-60"
    }`}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
          alert.triggered ? "bg-green-100" : "bg-gray-100"
        }`}>
          {alert.triggered ? <Check size={18} className="text-green-600" /> : <Bell size={18} className="text-gray-500" />}
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{alert.product}</p>
          <p className="text-xs text-gray-400 mt-0.5">{alert.store}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-gray-500">Prix actuel: <span className="font-medium text-gray-700">{alert.currentPrice} XPF</span></span>
            <span className="text-xs text-gray-300">→</span>
            <span className="text-xs text-gray-500">Cible: <span className="font-medium text-green-600">{alert.targetPrice} XPF</span></span>
            {savings > 0 && (
              <span className="flex items-center gap-1 text-xs text-orange-500">
                <TrendingDown size={12} />
                -{pct}% à économiser
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => onToggle(alert.id)}
          className={`w-10 h-6 rounded-full transition-colors relative ${alert.active ? "bg-green-500" : "bg-gray-200"}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${alert.active ? "translate-x-5" : "translate-x-1"}`} />
        </button>
        <button onClick={() => onDelete(alert.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
