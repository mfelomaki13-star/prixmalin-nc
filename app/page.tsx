import Link from "next/link";
import { ArrowRight, ShoppingCart, Bell, BarChart2, MapPin, TrendingDown, Users, Star } from "lucide-react";

const stores = [
  { name: "Carrefour", color: "bg-blue-100 text-blue-700" },
  { name: "Casino", color: "bg-red-100 text-red-700" },
  { name: "Géant", color: "bg-orange-100 text-orange-700" },
  { name: "Leader Price", color: "bg-yellow-100 text-yellow-700" },
  { name: "Jumbo Score", color: "bg-purple-100 text-purple-700" },
  { name: "Hyper U", color: "bg-green-100 text-green-700" },
];

const features = [
  {
    icon: ShoppingCart,
    title: "Comparez en temps réel",
    desc: "Saisissez votre liste de courses et comparez instantanément les prix dans tous les supermarchés.",
  },
  {
    icon: Bell,
    title: "Alertes de prix",
    desc: "Créez des alertes sur vos produits préférés et soyez notifié dès qu'un prix baisse.",
  },
  {
    icon: BarChart2,
    title: "Historique & tendances",
    desc: "Visualisez l'évolution des prix et identifiez les meilleures périodes pour faire vos courses.",
  },
  {
    icon: MapPin,
    title: "Par secteur géographique",
    desc: "Filtrez par zone (Grand Nouméa, Dumbéa, Païta…) pour trouver le magasin le plus proche et le moins cher.",
  },
];

const testimonials = [
  { name: "Sophie M.", role: "Nouméa", text: "J'économise en moyenne 8 000 XPF par mois grâce à PrixMalin NC !", stars: 5 },
  { name: "Jean-Paul T.", role: "Dumbéa", text: "Enfin un outil adapté à la Nouvelle-Calédonie. Simple et efficace.", stars: 5 },
  { name: "Marie K.", role: "Mont-Dore", text: "Les alertes de prix sont vraiment pratiques. Je ne rate plus aucune promo.", stars: 5 },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <TrendingDown size={14} />
            Économisez sur vos courses chaque semaine
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: "Syne, sans-serif" }}>
            Comparez les prix des courses en{" "}
            <span className="text-green-500">Nouvelle-Calédonie</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            PrixMalin NC compare automatiquement les prix dans tous vos supermarchés locaux.
            Faites vos courses intelligemment et économisez des milliers de XPF chaque mois.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/comparer" className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-green-200">
              Comparer maintenant
              <ArrowRight size={18} />
            </Link>
            <Link href="/abonnements" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-8 py-4 rounded-xl border border-gray-200 transition-colors">
              Voir les abonnements
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-16 max-w-xl mx-auto">
            {[
              { val: "12+", label: "Supermarchés" },
              { val: "50k+", label: "Produits" },
              { val: "8 000 XPF", label: "Économies/mois" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-green-600" style={{ fontFamily: "Syne, sans-serif" }}>{s.val}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stores */}
      <section className="py-12 px-4 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm text-gray-500 font-medium mb-6 uppercase tracking-wider">Supermarchés couverts</p>
          <div className="flex flex-wrap justify-center gap-3">
            {stores.map((s) => (
              <span key={s.name} className={`px-4 py-2 rounded-full text-sm font-medium ${s.color}`}>{s.name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-center text-gray-500 mb-12">Des outils puissants pour maîtriser votre budget courses</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-green-50 group-hover:bg-green-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Icon size={22} className="text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "Syne, sans-serif" }}>{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12" style={{ fontFamily: "Syne, sans-serif" }}>
            Ce que disent nos utilisateurs
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-green-500">
        <div className="max-w-2xl mx-auto text-center">
          <Users size={40} className="text-white/80 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Prêt à économiser ?
          </h2>
          <p className="text-green-100 mb-8">
            Rejoignez des milliers de Calédoniens qui font leurs courses intelligemment.
          </p>
          <Link href="/abonnements" className="inline-flex items-center gap-2 bg-white text-green-600 font-semibold px-8 py-4 rounded-xl hover:bg-green-50 transition-colors shadow-lg">
            Commencer gratuitement
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400 text-sm text-center">
        <p>© 2024 PrixMalin NC — Tous droits réservés</p>
        <p className="mt-1 text-gray-500">Comparateur de prix de courses en Nouvelle-Calédonie</p>
      </footer>
    </div>
  );
}
