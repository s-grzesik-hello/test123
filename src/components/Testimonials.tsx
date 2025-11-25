const testimonials = [
  {
    content: "Współpraca z firmą Prewencja to czysta przyjemność. Profesjonalne podejście, terminowość i świetny kontakt. Szkolenia BHP przeprowadzone na najwyższym poziomie.",
    author: "Anna Kowalska",
    role: "Kierownik HR",
    company: "Fabryka Mebli Sp. z o.o.",
    avatar: "AK",
  },
  {
    content: "Polecam firmę Prewencja każdemu przedsiębiorcy. Kompleksowa obsługa BHP i P.poż pozwoliła nam spokojnie przejść kontrolę PIP. Profesjonalizm na każdym kroku.",
    author: "Tomasz Nowak",
    role: "Właściciel",
    company: "Nowak Transport",
    avatar: "TN",
  },
  {
    content: "Dzięki szkoleniom online od Prewencji zaoszczędziliśmy czas i pieniądze. Platforma intuicyjna, materiały świetnie przygotowane. Na pewno będziemy kontynuować współpracę.",
    author: "Magdalena Wiśniewska",
    role: "Dyrektor Operacyjny",
    company: "Tech Solutions Polska",
    avatar: "MW",
  },
  {
    content: "Instrukcja Bezpieczeństwa Pożarowego przygotowana przez Prewencję była wzorowa. Szczegółowa, zgodna z przepisami i dostarczona przed terminem. Gorąco polecam!",
    author: "Piotr Lewandowski",
    role: "Administrator Budynku",
    company: "Centrum Handlowe Galeria",
    avatar: "PL",
  },
  {
    content: "Outsourcing BHP od Prewencji to najlepsza decyzja dla naszej firmy. Mamy spokój, że wszystko jest zgodne z przepisami, a koszty są znacznie niższe niż zatrudnienie specjalisty.",
    author: "Katarzyna Zielińska",
    role: "Prezes Zarządu",
    company: "Green Energy Sp. z o.o.",
    avatar: "KZ",
  },
  {
    content: "Audyt przeciwpożarowy przeprowadzony przez zespół Prewencji był bardzo dokładny. Otrzymaliśmy konkretne zalecenia i pomoc w ich wdrożeniu. Profesjonalna firma!",
    author: "Marek Kamiński",
    role: "Dyrektor Techniczny",
    company: "Zakłady Produkcyjne KAM",
    avatar: "MK",
  },
];

export default function Testimonials() {
  return (
    <section id="opinie" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
            Opinie klientów
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Co mówią o nas
            <span className="text-blue-700"> nasi klienci</span>
          </h2>
          <p className="text-xl text-gray-600">
            Zaufały nam setki firm z całej Polski. Zobacz, co mówią o współpracy z Prewencją.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm card-hover border border-gray-100"
            >
              {/* Quote icon */}
              <svg
                className="w-10 h-10 text-blue-200 mb-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              {/* Content */}
              <p className="text-gray-600 mb-6 leading-relaxed">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8">Zaufali nam m.in.:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["Producenci", "Firmy transportowe", "Biura", "Sklepy", "Magazyny", "Hotele"].map(
              (industry, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-gray-200 rounded-full text-gray-700 font-medium"
                >
                  {industry}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
