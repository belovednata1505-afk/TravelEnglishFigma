export function WhySpecial() {
  const features = [
    {
      icon: '💬',
      title: 'Живая практическая речь',
      description: 'Акцент на практическую, живую речь, а не на грамматику ради грамматики.',
    },
    {
      icon: '🌟',
      title: 'Реальные ситуации',
      description: 'Все ситуации — из реальной жизни путешественника.',
    },
    {
      icon: '🎮',
      title: 'Интерактивные задания',
      description: 'Ролевые игры, аудиоситуации, мини-квесты.',
    },
    {
      icon: '📈',
      title: 'Гарантия результата',
      description: 'Ребёнок выходит на уровень A2–B1 (Pre-Intermediate) за курс.',
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            ✨ Почему этот курс особенный?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border p-6 hover:border-accent/50 transition-all hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1"
            >
              <div className="mb-4 text-5xl">{feature.icon}</div>
              <h3 className="mb-3 text-accent">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
