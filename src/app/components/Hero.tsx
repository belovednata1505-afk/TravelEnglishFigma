export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0a0e1a] via-[#141824] to-[#1a1f2e] px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-[#ff8c42] blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 h-64 w-64 rounded-full bg-[#3dd9d9] blur-[120px]"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <div className="mb-6 inline-block rounded-full bg-secondary/10 px-6 py-2 text-sm text-secondary border border-secondary/20">
            Набор открыт!
          </div>

          <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Английский для путешествий
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg sm:text-xl text-foreground/80 leading-relaxed">
            Мечтаете свободно общаться за границей — от заказа кофе до поиска утраченного чемодана?
            Этот курс научит вашего ребёнка реальному разговорному английскому, который пригодится
            в отпуске, поездках и будущих путешествиях!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#signup"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
            >
              Записаться на курс
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <div className="text-sm text-muted-foreground">
              Группы маленькие — максимум 6 детей
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
