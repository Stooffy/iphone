import Image from "next/image";
import { SectionHeading } from "../../components/SectionHeading";

export default function AboutPage() {
  return (
    <section className="container-main py-14 sm:py-16">
      <SectionHeading
        kicker="о нас"
        title="История, концепция и подход к кофе"
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-card p-8 sm:p-10">
          <h2 className="mb-4 text-2xl font-black">Концепция</h2>
          <p className="mb-5 text-lg leading-8 text-stone-300">
           Кофейня задумывается как современное место с уютной и приятной атмосферой. Здесь важен не только вкус кофе, но и общее впечатление: интерьер, освещение, подача напитков и настроение пространства.
          </p>
          <p className="text-lg leading-8 text-stone-300">
            Основная идея — создать место, куда приятно прийти за чашкой хорошего кофе, отдохнуть или встретиться с друзьями. Сайт кофейни оформлен в простом и понятном стиле, чтобы посетитель мог легко познакомиться с заведением, посмотреть меню и быстро найти контактную информацию. ☕
          </p>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="relative h-full min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80"
              alt="Интерьер кофейни"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="glass-card p-7">
          <h3 className="mb-3 text-xl font-black">Качество</h3>
          <p className="text-stone-300">
            В центре внимания — стабильно вкусный кофе, хорошие ингредиенты и аккуратная работа с напитками.
          </p>
        </div>
        <div className="glass-card p-7">
          <h3 className="mb-3 text-xl font-black">Атмосфера</h3>
          <p className="text-stone-300">
            Пространство должно быть тёплым, фотогеничным и комфортным как для встреч, так и для спокойной работы.
          </p>
        </div>
        <div className="glass-card p-7">
          <h3 className="mb-3 text-xl font-black">Подача</h3>
          <p className="text-stone-300">
            Важно, чтобы напиток выглядел так же хорошо, как и ощущался на вкус, поэтому визуальный стиль здесь играет большую роль.
          </p>
        </div>
      </div>
    </section>
  );
}
