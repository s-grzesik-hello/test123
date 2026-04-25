export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center gradient-hero p-6">
      <section className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up">
        <div className="gradient-primary h-32 relative">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
              <div className="w-full h-full rounded-full gradient-accent flex items-center justify-center text-white text-3xl font-bold">
                JK
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 pb-8 px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Jan Kowalski</h1>
          <p className="text-sm text-gray-500 mt-1">Web Developer &amp; Designer</p>

          <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            Tworzę nowoczesne strony internetowe i aplikacje webowe.
            Pomagam firmom zaistnieć w sieci.
          </p>

          <div className="mt-6 space-y-3 text-left">
            <a
              href="mailto:kontakt@example.com"
              className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
            >
              <span className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center text-white text-sm">
                @
              </span>
              <span className="text-sm text-gray-700">kontakt@example.com</span>
            </a>
            <a
              href="tel:+48123456789"
              className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
            >
              <span className="w-9 h-9 rounded-lg gradient-accent flex items-center justify-center text-white text-sm">
                ☎
              </span>
              <span className="text-sm text-gray-700">+48 123 456 789</span>
            </a>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
              <span className="w-9 h-9 rounded-lg bg-gray-700 flex items-center justify-center text-white text-sm">
                ⌂
              </span>
              <span className="text-sm text-gray-700">Warszawa, Polska</span>
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full text-xs font-medium bg-gray-900 text-white hover:bg-gray-800 transition"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full text-xs font-medium btn-primary text-white"
            >
              LinkedIn
            </a>
            <a
              href="mailto:kontakt@example.com"
              className="px-4 py-2 rounded-full text-xs font-medium btn-accent text-white"
            >
              Napisz
            </a>
          </div>
        </div>

        <footer className="px-8 py-4 bg-gray-50 text-center text-xs text-gray-400 border-t border-gray-100">
          © {new Date().getFullYear()} Jan Kowalski
        </footer>
      </section>
    </main>
  );
}
