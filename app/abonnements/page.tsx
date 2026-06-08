import { Check, Zap, Star, Crown } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    id: "standard",
    name: "Standard",
    price: 490,
    icon: Zap,
    color: "border-gray-200",
    headerBg: "bg-gray-50",
    badge: null,
    features: [
      "Comparaison de prix en temps réel",
      "Jusqu'à 3 listes de courses",
      "5 alertes de prix actives",
      "Historique 3 mois",
      "Tous les supermarchés couverts",
      "Support par email",
    ],
    unavailable: ["Graphiques avancés", "Export PDF / Excel", "Alertes SMS", "Accès API"],
    cta: "Commencer",
    ctaStyle: "bg-gray-900 hover:bg-gray-800 text-white",
  },
  {
    id: "premium",
    name: "Premium",
    price: 890,
    icon: Star,
    color: "border-green-400 shadow-xl shadow-green-100",
    headerBg: "bg-green-500",
    badge: "Recommandé",
    features: [
      "Tout ce qui est inclus dans Standard",
      "Listes illimitées",
      "30 alertes de prix actives",
      "Historique 12 mois",
      "Graphiques et analyses avancés",
      "Export PDF / Excel",
      "Alertes par email & push",
      "Support prioritaire",
    ],
    unavailable: ["Alertes SMS", "Accès API"],
    cta: "Choisir Premium",
    ctaStyle: "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-200",
  },
  {
    id: "vip",
    name: "VIP",
    price: 1490,
    icon: Crown,
    color: "border-yellow-300",
    headerBg: "bg-gradient-to-br from-yellow-400 to-orange-400",
    badge: "Tout inclus",
    features: [
      "Tout ce qui est inclus dans Premium",
      "Alertes SMS en temps réel",
      "Accès API complet",
      "Rapport hebdomadaire personnalisé",
      "Gestionnaire de compte dédié",
      "Accès bêta aux nouvelles fonctionnalités",
      "Support téléphonique 7j/7",
    ],
    unavailable: [],
    cta: "Choisir VIP",
    ctaStyle: "bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white shadow-lg shadow-yellow-200",
  },
];

const faqs = [
  { q: "Puis-je changer de plan à tout moment ?", r: "Oui, vous pouvez upgrader ou downgrader votre abonnement à n'importe quel moment. Les changements prennent effet immédiatement." },
  { q: "Quelle est la méthode de paiement ?", r: "Nous acceptons les cartes bancaires Visa et Mastercard via Stripe, un système de paiement sécurisé." },
  { q: "Y a-t-il un engagement ?", r: "Non, tous nos abonnements sont sans engagement. Vous pouvez annuler à tout moment depuis votre profil." },
  { q: "Les prix incluent-ils la TVA ?", r: "Oui, tous les prix sont indiqués TTC en XPF (Franc CFP)." },
];

export default function AbonnementsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            <Zap size={14} />
            Choisissez votre plan
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "Syne, sans-serif" }}>
            Des tarifs transparents en XPF
          </h1>
          <p className="text-gray-500">
            Commencez gratuitement, évoluez selon vos besoins. Annulez à tout moment.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div key={plan.id} className={`bg-white rounded-2xl border-2 overflow-hidden flex flex-col relative ${plan.color}`}>
                {plan.badge && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}
                <div className={`p-6 ${plan.headerBg}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${plan.id === "premium" ? "bg-white/20" : "bg-white"}`}>
                    <Icon size={20} className={plan.id === "premium" ? "text-white" : plan.id === "vip" ? "text-yellow-600" : "text-gray-700"} />
                  </div>
                  <h2 className={`text-xl font-bold mb-1 ${plan.id === "premium" || plan.id === "vip" ? "text-white" : "text-gray-900"}`} style={{ fontFamily: "Syne, sans-serif" }}>
                    {plan.name}
                  </h2>
                  <div className={`flex items-baseline gap-1 ${plan.id === "premium" || plan.id === "vip" ? "text-white" : "text-gray-900"}`}>
                    <span className="text-3xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>{plan.price}</span>
                    <span className="text-sm opacity-80">XPF / mois</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <Check size={15} className="text-green-500 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                    {plan.unavailable.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-400 line-through">
                        <Check size={15} className="text-gray-200 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/profil"
                    className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${plan.ctaStyle}`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center" style={{ fontFamily: "Syne, sans-serif" }}>
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.r}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
