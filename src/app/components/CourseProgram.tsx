export function CourseProgram() {
  const modules = [
    {
      number: '1',
      title: 'Аэропорт без стресса',
      description: 'Регистрация, паспортный контроль, вопросы на таможне — всё на английском.',
      result: 'Уверенность уже в первые часы за границей.',
      icon: '✈️',
      gradient: 'from-primary/20 to-primary/5',
    },
    {
      number: '2',
      title: 'В отеле: заселение и помощь',
      description: 'Как попросить сменить номер, вызвать уборку или спросить про Wi-Fi.',
      result: 'Практика вежливых фраз и повседневной лексики.',
      icon: '🏨',
      gradient: 'from-secondary/20 to-secondary/5',
    },
    {
      number: '3',
      title: 'Кафе и рестораны',
      description: 'Заказ еды, вопросы про аллергены, счёт и чаевые.',
      result: 'Развитие гастрономического словаря и уверенности в общении.',
      icon: '🍽️',
      gradient: 'from-accent/20 to-accent/5',
    },
    {
      number: '4',
      title: 'На улице: ориентирование и просьбы',
      description: 'Как спросить дорогу, вызвать такси или найти аптеку.',
      result: 'Понимание устной речи и произношения в реальных ситуациях.',
      icon: '🗺️',
      gradient: 'from-primary/20 to-primary/5',
    },
    {
      number: '5',
      title: 'Экстренные случаи',
      description: 'Потеря вещей, болезнь, помощь полиции — всё это на английском.',
      result: 'Важные фразы, которые могут спасти отпуск.',
      icon: '🆘',
      gradient: 'from-secondary/20 to-secondary/5',
    },
    {
      number: '6–8',
      title: 'Туризм и развлечения',
      description: 'Покупка билетов, экскурсии, общение с гидами, музеи и парки.',
      result: 'Погружение в культурный контекст через язык.',
      icon: '🎭',
      gradient: 'from-accent/20 to-accent/5',
    },
    {
      number: '9',
      title: 'Дружба в путешествиях',
      description: 'Как познакомиться с другими детьми или подростками за границей.',
      result: 'Игровая практика диалогов и неформального общения.',
      icon: '🤝',
      gradient: 'from-primary/20 to-primary/5',
    },
    {
      number: '10',
      title: 'Дипломный проект: «Мой идеальный отпуск»',
      description: 'Ребёнок планирует воображаемое путешествие и представляет его на английском.',
      result: 'Развитие связной речи и творческого самовыражения.',
      icon: '🎓',
      gradient: 'from-secondary/20 to-secondary/5',
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            📚 Программа курса
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            10 практических модулей для уверенного общения в любой ситуации
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {modules.map((module, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${module.gradient} border border-border p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:scale-[1.02]`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-background/50 text-3xl backdrop-blur-sm border border-border/50">
                    {module.icon}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
                    Модуль {module.number}
                  </div>
                  <h3 className="mb-3 text-foreground">{module.title}</h3>
                  <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
                    {module.description}
                  </p>
                  <div className="flex items-start gap-2 rounded-lg bg-background/50 p-3 border border-border/30">
                    <span className="flex-shrink-0 text-secondary">👉</span>
                    <p className="text-sm text-foreground/90">{module.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
