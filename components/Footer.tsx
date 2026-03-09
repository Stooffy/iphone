export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container-main grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold">Coffee Atelier</h3>
          <p className="text-sm text-stone-300">
            Современная кофейня с красивой подачей, атмосферным интерьером и авторскими напитками.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold">Контакты</h3>
          <p className="text-sm text-stone-300">г. Москва, ул. Кофейная, 18</p>
          <p className="text-sm text-stone-300">+7 (999) 456-78-90</p>
          <p className="text-sm text-stone-300">hello@coffeeatelier.ru</p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold">Время работы</h3>
          <p className="text-sm text-stone-300">Пн–Пт: 08:00–22:00</p>
          <p className="text-sm text-stone-300">Сб–Вс: 09:00–23:00</p>
        </div>
      </div>
    </footer>
  );
}
