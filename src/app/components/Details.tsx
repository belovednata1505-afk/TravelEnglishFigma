export function Details() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Technical Requirements */}
          <div className="rounded-2xl bg-card border border-border p-8 hover:border-secondary/50 transition-all">
            <div className="mb-4 text-4xl">💻</div>
            <h3 className="mb-4 text-secondary">Что потребуется</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 text-secondary">•</span>
                <span>Стационарный компьютер или ноутбук с наушниками и микрофоном</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 text-secondary">•</span>
                <span>Стабильный интернет и Zoom</span>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="rounded-2xl bg-card border border-border p-8 hover:border-primary/50 transition-all">
            <div className="mb-4 text-4xl">🕒</div>
            <h3 className="mb-4 text-primary">Расписание</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 text-primary">•</span>
                <div>
                  <div className="text-foreground">Четверг, 15:00 (МСК)</div>
                  <div className="text-sm">группа 4–5 класс</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1 text-primary">•</span>
                <div>
                  <div className="text-foreground">Пятница, 15:30 (МСК)</div>
                  <div className="text-sm">группа 6–8 класс</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Pricing */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 p-8 hover:border-primary/50 transition-all">
            <div className="mb-4 text-4xl">💳</div>
            <h3 className="mb-4 text-accent">Стоимость</h3>
            <div className="space-y-4">
              <div className="rounded-lg bg-background/50 p-4 border border-border/50">
                <div className="text-sm text-muted-foreground mb-1">Полный курс (10 уроков)</div>
                <div className="text-foreground">12 000 руб</div>
              </div>
              <div className="rounded-lg bg-background/50 p-4 border border-border/50">
                <div className="text-sm text-muted-foreground mb-1">Абонемент</div>
                <div className="text-foreground">1 300 руб / урок</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 p-8 md:p-12">
          <div className="mb-4 text-5xl">📢</div>
          <h2 className="mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Набор открыт!
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-foreground/80 leading-relaxed">
            Группы маленькие — максимум 6 детей, чтобы каждый получил внимание. Места ограничены!
          </p>
          <p className="mx-auto max-w-3xl text-muted-foreground mb-8 leading-relaxed">
            👉 Запишитесь сейчас — и следующее путешествие станет первым, где ваш ребёнок
            заговорит по-английски без страха!
          </p>
        </div>
      </div>
    </section>
  );
}
