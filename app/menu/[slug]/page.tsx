import Image from "next/image";
import Link from "next/link";
import { getMenuItem, menuItems } from "../../../data/menu";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DishPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getMenuItem(slug);

  if (!item) {
    notFound();
  }

  return (
    <section className="container-main py-14 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass-card overflow-hidden">
          <div className="relative h-[420px] w-full sm:h-[520px]">
            <Image src={item.image} alt={item.name} fill className="object-cover" priority />
          </div>
        </div>

        <div className="glass-card flex flex-col justify-center p-8 sm:p-10">
          <div className="section-kicker w-fit">{item.category}</div>
          <h1 className="mb-4 text-4xl font-black sm:text-5xl">{item.name}</h1>
          <p className="mb-6 text-lg leading-8 text-stone-300">{item.description}</p>
          <div className="mb-8 inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-5 py-3 text-lg font-semibold">
            {item.price}
          </div>
          <Link href="/menu" className="pill-btn-primary w-fit">
            Назад в меню
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}
