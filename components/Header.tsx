import Link from "next/link";

const links = [
  { href: "/", label: "Главная" },
  { href: "/menu", label: "Меню" },
  { href: "/about", label: "О нас" },
  { href: "/find-us", label: "Где нас найти" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#120b08]/70 backdrop-blur-xl">
      <div className="container-main flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-400 text-xl text-coffee-950 shadow-glow animate-floaty">
            ☕
          </div>
          <div>
            <div className="text-lg font-black tracking-wide">Coffee Atelier</div>
            <div className="text-xs text-stone-400">specialty coffee & desserts</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
