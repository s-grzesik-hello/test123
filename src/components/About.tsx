const stats = [
  { value: "15+", label: "Lat doświadczenia" },
  { value: "500+", label: "Zadowolonych klientów" },
  { value: "10 000+", label: "Przeszkolonych osób" },
  { value: "100%", label: "Zgodność z przepisami" },
];

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Certyfikowani specjaliści",
    description: "Nasz zespół składa się z wykwalifikowanych specjalistów BHP z odpowiednimi uprawnieniami i certyfikatami.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Elastyczne terminy",
    description: "Dostosowujemy się do harmonogramu Twojej firmy. Szkolenia w siedzibie klienta lub online.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Konkurencyjne ceny",
    description: "Oferujemy atrakcyjne ceny przy zachowaniu najwyższej jakości usług. Rabaty dla stałych klientów.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Stałe wsparcie",
    description: "Zapewniamy ciągłe wsparcie i doradztwo. Jesteśmy dostępni gdy nas potrzebujesz.",
  },
];

export default function About() {
  return (
    <section id="o-nas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
              O firmie Prewencja
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Twój partner w zakresie
              <span className="text-blue-700"> bezpieczeństwa pracy</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Firma <strong>Prewencja</strong> to zespół doświadczonych specjalistów z pasją do
              bezpieczeństwa. Od ponad 15 lat pomagamy polskim przedsiębiorstwom w zapewnieniu
              bezpiecznych warunków pracy i zgodności z przepisami BHP oraz ochrony przeciwpożarowej.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Naszą misją jest ochrona zdrowia i życia pracowników poprzez edukację,
              profesjonalne doradztwo i kompleksową obsługę w zakresie bezpieczeństwa.
            </p>

            {/* Features grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Stats */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute inset-0 gradient-primary rounded-3xl transform rotate-3 opacity-10" />

            <div className="relative bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-10 text-white">
              <h3 className="text-2xl font-bold mb-8">Prewencja w liczbach</h3>

              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl sm:text-5xl font-bold text-orange-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-blue-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA in stats box */}
              <div className="mt-10 pt-8 border-t border-white/20">
                <p className="text-blue-200 mb-4">
                  Dołącz do grona zadowolonych klientów!
                </p>
                <a
                  href="#kontakt"
                  className="inline-flex items-center btn-accent text-white px-6 py-3 rounded-full font-semibold"
                >
                  Skontaktuj się z nami
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
