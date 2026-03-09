import Link from "next/link";
import { SectionHeading } from "../../components/SectionHeading";

export default function FindUsPage() {
  return (
    <section className="container-main py-14 sm:py-16">
      <SectionHeading
        kicker="где нас найти"
        title="Контакты, часы работы и карта"
        text="По заданию здесь есть адрес, время работы, контактная информация и заглушка под карту."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-8 sm:p-10">
          <div className="space-y-7">
            <div>
              <h2 className="mb-2 text-xl font-black">Адрес</h2>
              <p className="text-stone-300">г. Москва, ул. Кофейная, 18</p>
            </div>
            <div>
              <h2 className="mb-2 text-xl font-black">Часы работы</h2>
              <p className="text-stone-300">Понедельник — Пятница: 08:00–22:00</p>
              <p className="text-stone-300">Суббота — Воскресенье: 09:00–23:00</p>
            </div>
            <div>
              <h2 className="mb-2 text-xl font-black">Контактная информация</h2>
              <p className="text-stone-300">Телефон: +7 (999) 456-78-90</p>
              <p className="text-stone-300">Email: hello@coffeeatelier.ru</p>
            </div>

            <Link href="/" className="pill-btn-primary">
              Вернуться на главную
            </Link>
          </div>
        </div>

        <div className="glass-card overflow-hidden p-4">
          <div className="grid h-full min-h-[420px] place-items-center rounded-[26px] border border-dashed border-white/15 bg-[radial-gradient(circle_at_top,_rgba(253,230,138,0.16),_transparent_28%),linear-gradient(180deg,_rgba(255,255,255,0.07),_rgba(255,255,255,0.03))] text-center">
            <div className="px-6">
              <div className="mb-4 text-6xl animate-floaty">📍</div>
              <h2 className="mb-3 text-3xl font-black">Заглушка под карту</h2>
              <p className="mx-auto max-w-md text-lg leading-8 text-stone-300">
                При желании сюда легко можно вставить iframe-карту, но уже сейчас блок выглядит законченно и красиво.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
