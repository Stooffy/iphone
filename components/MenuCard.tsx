import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "../data/menu";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="glass-card group overflow-hidden transition duration-300 hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.24em] text-amber-300">{item.category}</p>
            <h3 className="text-2xl font-black">{item.name}</h3>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
            {item.price}
          </span>
        </div>

        <p className="text-stone-300">{item.shortDescription}</p>

        <Link href={`/menu/${item.slug}`} className="pill-btn-secondary">
          Подробнее
        </Link>
      </div>
    </article>
  );
}
