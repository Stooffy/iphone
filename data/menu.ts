export type MenuItem = {
  slug: string;
  name: string;
  price: string;
  shortDescription: string;
  description: string;
  image: string;
  category: string;
};

export const menuItems: MenuItem[] = [
  {
    slug: "signature-latte",
    name: "Signature Latte",
    price: "340 ₽",
    shortDescription: "Нежный латте с мягкой карамельной пенкой и фирменной подачей.",
    description:
      "Напиток на основе двойного эспрессо, молока и лёгкой карамельной пены. Вкус получается мягким, сладковатым и очень уютным. Хорошо подходит для спокойного утра или встречи в кофейне.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    category: "Кофе"
  },
  {
    slug: "vanilla-raf",
    name: "Ванильный раф",
    price: "360 ₽",
    shortDescription: "Кремовый кофейный напиток со сливочной текстурой и ароматом ванили.",
    description:
      "Раф готовится на эспрессо, сливках и ванильном сиропе. Напиток отличается плотной текстурой, мягким вкусом и десертным настроением.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80",
    category: "Кофе"
  },
  {
    slug: "matcha-tonic",
    name: "Матча-тоник",
    price: "320 ₽",
    shortDescription: "Освежающий холодный напиток с матча и лёгкой цитрусовой горчинкой.",
    description:
      "Холодный напиток на основе матча и тоника. Освежает, бодрит и отлично смотрится в подаче, поэтому часто становится выбором для тёплого дня.",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80",
    category: "Авторские напитки"
  },
  {
    slug: "berry-cheesecake",
    name: "Ягодный чизкейк",
    price: "390 ₽",
    shortDescription: "Нежный чизкейк с ягодным слоем и красивой подачей.",
    description:
      "Лёгкий сливочный десерт с песочной основой и насыщенным ягодным акцентом. Хорошо дополняет капучино, флэт уайт или американо.",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=80",
    category: "Десерты"
  },
  {
    slug: "almond-croissant",
    name: "Миндальный круассан",
    price: "270 ₽",
    shortDescription: "Хрустящая выпечка с миндальной начинкой и румяной корочкой.",
    description:
      "Свежий слоёный круассан с миндальным кремом и лёгкой сладостью. Отлично подходит к утреннему кофе и выглядит очень аппетитно.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80",
    category: "Выпечка"
  },
  {
    slug: "brunch-set",
    name: "Brunch Set",
    price: "520 ₽",
    shortDescription: "Лёгкий завтрак с кофе и десертным акцентом.",
    description:
      "Небольшой сет для позднего завтрака: кофе, выпечка и десертный элемент. Подходит для неспешного старта дня и отдыха в красивом интерьере.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    category: "Завтраки"
  }
];

export function getMenuItem(slug: string) {
  return menuItems.find((item) => item.slug === slug);
}
