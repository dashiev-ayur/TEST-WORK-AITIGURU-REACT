import type { Product } from "@/shared/models/product";

const NAMES = [
  "Смартфон Apple iPhone 17",
  "Планшет Samsung Galaxy Tab S11",
  "Ноутбук ASUS Zenbook 14",
  "Наушники Sony WH-1000XM6",
  "Умные часы Garmin Fenix 8",
  "Телевизор LG OLED C5",
  "Игровая консоль PlayStation 5",
  "Камера Canon EOS R8",
  "Монитор Dell UltraSharp 27",
  "Колонка JBL Charge 6",
];

const CATS = [
  "Телефоны",
  "Планшеты",
  "Ноутбуки",
  "Аудио",
  "Часы",
  "ТВ и видео",
  "Игры",
  "Фото",
  "Мониторы",
  "Аудио",
];

const VENDORS = [
  "Apple",
  "Samsung",
  "ASUS",
  "Sony",
  "Garmin",
  "LG",
  "Sony",
  "Canon",
  "Dell",
  "JBL",
];

function sku(i: number) {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const s =
    a[i % a.length] +
    a[(i * 3) % a.length] +
    a[(i * 7) % a.length] +
    a[(i * 11) % a.length] +
    a[(i * 13) % a.length] +
    "-" +
    ((i * 17) % 90 + 10);
  return s;
}

/** Демо-данные: 120 строк, как в макете пагинации */
export const DEMO_PRODUCT_POSITIONS: Product[] = Array.from(
  { length: 120 },
  (_, i) => {
    const idx = i % NAMES.length;
    const rating = Math.round((3 + ((i * 13) % 25) / 10) * 10) / 10;
    const price = 5000 + ((i * 733) % 200000) + (i % 7) * 99;
    return {
      id: String(i + 1),
      name: i < NAMES.length ? NAMES[idx]! : `${NAMES[idx]} (${Math.floor(i / NAMES.length) + 1})`,
      category: CATS[idx]!,
      image: null,
      vendor: VENDORS[idx]!,
      sku: sku(i),
      rating,
      price,
    };
  },
);
