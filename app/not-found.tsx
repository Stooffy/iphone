import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-main grid min-h-[60vh] place-items-center py-16">
      <div className="glass-card max-w-xl p-10 text-center">
        <div className="mb-4 text-7xl font-black text-amber-200">404</div>
        <h1 className="mb-3 text-3xl font-black">Страница не найдена</h1>
        <p className="mb-6 text-stone-300">
          Похоже, ссылка устарела или страница была перемещена.
        </p>
        <Link href="/" className="pill-btn-primary">
          Вернуться на главную
        </Link>
      </div>
    </section>
  );
}
