export function Footer() {
  return (
    <footer id="signup" className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-[#0a0e1a]">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <a
            href="#signup"
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-accent px-12 py-6 text-lg text-primary-foreground hover:scale-105 transition-all shadow-2xl shadow-primary/30 hover:shadow-primary/50"
          >
            <span>Записаться на курс</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        <div className="border-t border-border/30 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Курс «Английский для путешествий» • 2026
          </p>
          <p className="mt-2 text-xs text-muted-foreground/60">
            Начните новое приключение в мире английского языка
          </p>
        </div>
      </div>
    </footer>
  );
}
