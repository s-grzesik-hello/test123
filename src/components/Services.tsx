const services = [
  {
    category: "Szkolenia BHP",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "blue",
    items: [
      {
        title: "Szkolenia wstępne BHP",
        description: "Obowiązkowe szkolenie dla nowo zatrudnionych pracowników. Instruktaż ogólny i stanowiskowy zgodny z przepisami.",
        features: ["Instruktaż ogólny", "Instruktaż stanowiskowy", "Zaświadczenie"],
      },
      {
        title: "Szkolenia okresowe BHP",
        description: "Regularne szkolenia aktualizujące wiedzę pracowników. Dostosowane do grup zawodowych i stanowisk.",
        features: ["Dla pracowników", "Dla pracodawców", "Dla kadry kierowniczej"],
      },
      {
        title: "Szkolenia online",
        description: "Wygodna forma nauki przez internet. Elastyczne terminy i dostęp 24/7 do materiałów szkoleniowych.",
        features: ["Platforma e-learning", "Certyfikat online", "Wsparcie techniczne"],
      },
    ],
  },
  {
    category: "Usługi P.poż",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    color: "red",
    items: [
      {
        title: "Instrukcje Bezpieczeństwa Pożarowego",
        description: "Opracowanie kompleksowej dokumentacji IBP zgodnej z aktualnymi przepisami i wymaganiami PSP.",
        features: ["Analiza zagrożeń", "Plany ewakuacji", "Procedury alarmowe"],
      },
      {
        title: "Audyty przeciwpożarowe",
        description: "Szczegółowa kontrola stanu bezpieczeństwa pożarowego obiektu z raportem i zaleceniami.",
        features: ["Inspekcja obiektu", "Raport z zaleceniami", "Plan naprawczy"],
      },
      {
        title: "Szkolenia przeciwpożarowe",
        description: "Praktyczne szkolenia z zakresu ochrony przeciwpożarowej, ewakuacji i użycia gaśnic.",
        features: ["Obsługa gaśnic", "Ewakuacja", "Pierwsza pomoc"],
      },
    ],
  },
  {
    category: "Dodatkowe usługi",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: "green",
    items: [
      {
        title: "Ocena ryzyka zawodowego",
        description: "Profesjonalna analiza i dokumentacja ryzyka na stanowiskach pracy zgodna z wymogami prawnymi.",
        features: ["Identyfikacja zagrożeń", "Dokumentacja", "Aktualizacje"],
      },
      {
        title: "Outsourcing BHP",
        description: "Kompleksowa obsługa BHP Twojej firmy. Stały nadzór specjalisty bez konieczności zatrudniania.",
        features: ["Stały nadzór", "Dokumentacja", "Reprezentacja przed PIP"],
      },
      {
        title: "Postępowania powypadkowe",
        description: "Profesjonalne prowadzenie dokumentacji i postępowań w przypadku wypadków przy pracy.",
        features: ["Protokoły", "Analiza przyczyn", "Działania zapobiegawcze"],
      },
    ],
  },
];

export default function Services() {
  return (
    <section id="uslugi" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Nasze usługi
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Kompleksowe rozwiązania dla
            <span className="text-blue-700"> bezpieczeństwa</span>
          </h2>
          <p className="text-xl text-gray-600">
            Oferujemy pełen zakres usług z dziedziny BHP i ochrony przeciwpożarowej.
            Dostosowujemy rozwiązania do indywidualnych potrzeb każdego klienta.
          </p>
        </div>

        {/* Services grid */}
        <div className="space-y-16">
          {services.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              {/* Category header */}
              <div className="flex items-center space-x-4 mb-8">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${
                    category.color === "blue"
                      ? "bg-blue-600"
                      : category.color === "red"
                      ? "bg-red-500"
                      : "bg-green-600"
                  }`}
                >
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
              </div>

              {/* Services cards */}
              <div className="grid md:grid-cols-3 gap-6">
                {category.items.map((service, serviceIndex) => (
                  <div
                    key={serviceIndex}
                    className="bg-white rounded-2xl p-8 shadow-sm card-hover border border-gray-100"
                  >
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <svg
                            className={`w-5 h-5 mr-2 ${
                              category.color === "blue"
                                ? "text-blue-500"
                                : category.color === "red"
                                ? "text-red-500"
                                : "text-green-500"
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#kontakt"
                      className={`inline-flex items-center mt-6 font-semibold ${
                        category.color === "blue"
                          ? "text-blue-600 hover:text-blue-700"
                          : category.color === "red"
                          ? "text-red-500 hover:text-red-600"
                          : "text-green-600 hover:text-green-700"
                      } transition-colors`}
                    >
                      Zapytaj o cenę
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
