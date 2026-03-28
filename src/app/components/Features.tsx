export function Features() {
  const groups = [
    {
      title: '4–5 класс',
      schedule: 'Четверг, 15:00 (МСК)',
      icon: '🎒',
    },
    {
      title: '6–8 класс',
      schedule: 'Пятница, 15:30 (МСК)',
      icon: '🌍',
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            📌 Для кого курс
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {groups.map((group, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border p-8 hover:border-secondary/50 transition-all hover:shadow-xl hover:shadow-secondary/10"
            >
              <div className="absolute top-0 right-0 text-8xl opacity-5 transform translate-x-4 -translate-y-4">
                {group.icon}
              </div>

              <div className="relative">
                <div className="mb-4 text-5xl">{group.icon}</div>
                <h3 className="mb-2 text-primary">{group.title}</h3>
                <p className="text-muted-foreground">{group.schedule}</p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
