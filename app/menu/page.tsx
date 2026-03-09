import { MenuCard } from "../../components/MenuCard";
import { SectionHeading } from "../../components/SectionHeading";
import { menuItems } from "../../data/menu";

export default function MenuPage() {
  return (
    <section className="container-main py-14 sm:py-16">
      <SectionHeading
        kicker="меню"
        title="Напитки, десерты и красивые сочетания"
        text="Страница меню включает карточки блюд и напитков с названием, ценой, кратким описанием и переходом на страницу конкретной позиции."
      />

      <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {menuItems.map((item) => (
          <MenuCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
