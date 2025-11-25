export default function CTA() {
  return (
    <section id="kontakt" className="py-24 gradient-hero relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="text-white">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Gotowy zadbać o
              <span className="text-orange-400"> bezpieczeństwo</span>?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Skontaktuj się z nami już dziś i otrzymaj bezpłatną wycenę usług
              dopasowanych do potrzeb Twojej firmy.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mb-8">
              <a
                href="tel:+48123456789"
                className="flex items-center space-x-4 text-white hover:text-orange-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Zadzwoń do nas</div>
                  <div className="text-lg font-semibold">+48 123 456 789</div>
                </div>
              </a>

              <a
                href="mailto:kontakt@prewencja.eu"
                className="flex items-center space-x-4 text-white hover:text-orange-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Napisz do nas</div>
                  <div className="text-lg font-semibold">kontakt@prewencja.eu</div>
                </div>
              </a>

              <div className="flex items-center space-x-4 text-white">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Obsługujemy</div>
                  <div className="text-lg font-semibold">Cała Polska</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - Contact form */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Bezpłatna wycena</h3>
            <p className="text-gray-600 mb-8">Wypełnij formularz, a oddzwonimy w ciągu 24h</p>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                    placeholder="Jan Kowalski"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                    placeholder="+48 123 456 789"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                  placeholder="jan@firma.pl"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Czym jesteś zainteresowany?
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white"
                >
                  <option value="">Wybierz usługę...</option>
                  <option value="bhp-wstepne">Szkolenia wstępne BHP</option>
                  <option value="bhp-okresowe">Szkolenia okresowe BHP</option>
                  <option value="bhp-online">Szkolenia BHP online</option>
                  <option value="ppoz-ibp">Instrukcja Bezpieczeństwa Pożarowego</option>
                  <option value="ppoz-audyt">Audyt przeciwpożarowy</option>
                  <option value="ppoz-szkolenie">Szkolenie przeciwpożarowe</option>
                  <option value="outsourcing">Outsourcing BHP</option>
                  <option value="inne">Inna usługa</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Wiadomość (opcjonalnie)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none"
                  placeholder="Opisz krótko czego potrzebujesz..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary text-white py-4 rounded-xl font-semibold text-lg"
              >
                Wyślij zapytanie
              </button>

              <p className="text-xs text-gray-500 text-center">
                Wysyłając formularz, wyrażasz zgodę na przetwarzanie danych osobowych
                zgodnie z naszą polityką prywatności.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
