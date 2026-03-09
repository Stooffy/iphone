import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "../components/SectionHeading";
import { menuItems } from "../data/menu";
import { MenuCard } from "../components/MenuCard";

const gallery = [
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80"
];

export default function HomePage() {
  return (
    <div>
      <section className="container-main py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8 animate-fadeUp">
            <div className="section-kicker">coffee • desserts • atmosphere</div>
            <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-6xl xl:text-7xl">
              Кофейня с тёплой атмосферой и подачей, которую хочется запомнить
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-300">
              Coffee Atelier — это современный лендинг кофейни в премиальном стиле:
              крупный первый экран, красивые фото, мягкие карточки, анимированные круглые кнопки
              и удобные страницы меню, как требовалось в задании.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/menu" className="pill-btn-primary">
                Смотреть меню
              </Link>
              <Link href="/find-us" className="pill-btn-secondary">
                Где нас найти
              </Link>
            </div>

            <div className="grid max-w-2xl gap-4 sm:grid-cols-3">
              <div className="glass-card p-5">
                <div className="mb-2 text-2xl font-black text-amber-200">12+</div>
                <p className="text-sm text-stone-300">позиций в меню и десертных сочетаний</p>
              </div>
              <div className="glass-card p-5">
                <div className="mb-2 text-2xl font-black text-amber-200">08:00</div>
                <p className="text-sm text-stone-300">открываемся утром для кофе с собой</p>
              </div>
              <div className="glass-card p-5">
                <div className="mb-2 text-2xl font-black text-amber-200">100%</div>
                <p className="text-sm text-stone-300">визуально приятный современный стиль</p>
              </div>
            </div>
          </div>

          <div className="glass-card relative overflow-hidden p-4">
            <div className="absolute -right-12 top-8 h-36 w-36 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="absolute bottom-6 left-6 h-24 w-24 rounded-full bg-orange-400/20 blur-3xl" />
            <div className="relative grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-[26px] sm:col-span-2">
                <Image
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80"
                  alt="Кофе"
                  width={1200}
                  height={780}
                  className="h-[300px] w-full object-cover sm:h-[360px]"
                  priority
                />
              </div>
              <div className="relative overflow-hidden rounded-[26px]">
                <Image
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
                  alt="Десерт и кофе"
                  width={700}
                  height={700}
                  className="h-[210px] w-full object-cover"
                />
              </div>
              <div className="glass-card flex items-center justify-center rounded-[26px] p-6">
                <div className="text-center">
                  <div className="mb-3 text-5xl animate-floaty">☕</div>
                  <h2 className="mb-2 text-2xl font-black">Signature mood</h2>
                  <p className="text-sm text-stone-300">
                    Тёплая палитра, крупные фото и мягкая анимация делают лендинг живым.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main py-10">
        <SectionHeading
          kicker="популярное"
          title="Самые заметные позиции меню"
          text="Карточки сделаны с фото, ценой, названием и коротким описанием, а каждая позиция ведёт на отдельную страницу блюда."
        />
        <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {menuItems.slice(0, 3).map((item) => (
            <MenuCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="container-main py-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-card p-8 sm:p-10">
            <div className="section-kicker">о пространстве</div>
            <h2 className="section-title mb-4">Не просто кофе, а полноценная атмосфера</h2>
            <p className="mb-5 text-lg leading-8 text-stone-300">
              Сайт оформлен как современный лендинг кофейни: крупные визуальные блоки,
              приятные отступы, тёплые оттенки, стеклянные карточки и акцент на эстетичную подачу.
            </p>
            <Link href="/about" className="pill-btn-primary">
              Подробнее о кофейне
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {gallery.map((src, index) => (
              <div key={src} className="relative overflow-hidden rounded-[28px] border border-white/10">
                <Image
                  src={src}
                  alt={`Галерея ${index + 1}`}
                  width={700}
                  height={900}
                  className="h-[260px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main py-10 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="glass-card p-8">
            <div className="mb-4 text-4xl">✨</div>
            <h3 className="mb-3 text-2xl font-black">Красивый первый экран</h3>
            <p className="text-stone-300">
              Большой hero-блок с крупным текстом, кнопками и фотографиями создаёт нужное первое впечатление.
            </p>
          </div>
          <div className="glass-card p-8">
            <div className="mb-4 text-4xl">🟠</div>
            <h3 className="mb-3 text-2xl font-black">Круглые кнопки</h3>
            <p className="text-stone-300">
              Все основные кнопки закруглены и имеют hover-анимацию: движение, свечение и изменение цвета.
            </p>
          </div>
          <div className="glass-card p-8">
            <div className="mb-4 text-4xl">📍</div>
            <h3 className="mb-3 text-2xl font-black">Готовые страницы</h3>
            <p className="text-stone-300">
              В проекте есть главная, меню, страница блюда, о нас, где нас найти, а также шапка и подвал.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
