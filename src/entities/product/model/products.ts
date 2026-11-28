import { asset } from '@/shared/config';
import { type Text, tx } from '@/shared/i18n';

type PricePart = { key: string; label: Text; color: string };

export const PRICE_PARTS = [
  { key: 'materials', label: tx('Материалы', 'Materials'), color: '#9A9A9A' },
  { key: 'production', label: tx('Производство', 'Production'), color: '#0A0A0A' },
  { key: 'shipping', label: tx('Доставка', 'Shipping'), color: '#D4D4D4' },
  { key: 'margin', label: tx('Наша доля', 'Our margin'), color: '#E8622C' },
] as const satisfies readonly PricePart[];

export type PricePartKey = (typeof PRICE_PARTS)[number]['key'];

export type Sale = 'drop' | 'stock';

type ProductInput = {
  id: string;
  category: Text;
  brand: string;
  name: Text;
  colorway: Text;
  price: number;
  sale: Sale;
  edition: number;
  sizes: readonly string[];
  soldOut: readonly string[];
  passport: readonly (readonly [label: Text, value: Text])[];
  // проценты от цены, в сумме 100
  split: Readonly<Record<PricePartKey, number>>;
  story: Text;
};

const CATEGORY = {
  shoes: tx('Обувь', 'Footwear'),
  outer: tx('Верхняя одежда', 'Outerwear'),
  knit: tx('Трикотаж', 'Knitwear'),
  pants: tx('Брюки', 'Trousers'),
  acc: tx('Аксессуары', 'Accessories'),
};

const FIELD = {
  upper: tx('Верх', 'Upper'),
  sole: tx('Подошва', 'Sole'),
  fabric: tx('Ткань', 'Fabric'),
  yarn: tx('Пряжа', 'Yarn'),
  factory: tx('Фабрика', 'Factory'),
  fit: tx('Посадка', 'Fit'),
  care: tx('Уход', 'Care'),
  lasts: tx('Прослужит', 'Lasts'),
  volume: tx('Объём', 'Volume'),
};

const FIT_TRUE = tx('В размер', 'True to size');
const FIT_STRAIGHT = tx('Прямая', 'Straight');
const IVANOVO = tx('Иваново', 'Ivanovo, Russia');
const MOSCOW = tx('Москва', 'Moscow, Russia');
const BLACK = tx('Чёрный', 'Black');

const input = [
  {
    id: 'sneaker',
    category: CATEGORY.shoes,
    brand: 'KŌJI STUDIO',
    name: tx('Runner 01 «Ash»', 'Runner 01 “Ash”'),
    colorway: tx('Пепел / мел', 'Ash / chalk'),
    price: 18900,
    sale: 'drop',
    edition: 300,
    sizes: ['40', '41', '42', '43', '44', '45'],
    soldOut: ['41', '44'],
    passport: [
      [FIELD.upper, tx('Замша, сетка', 'Suede, mesh')],
      [FIELD.sole, tx('Каучук, вулканизация', 'Vulcanized rubber')],
      [FIELD.factory, tx('Португалия, Порту', 'Porto, Portugal')],
      [FIELD.fit, FIT_TRUE],
      [FIELD.care, tx('Щётка для замши', 'Suede brush')],
    ],
    split: { materials: 34, production: 30, shipping: 8, margin: 28 },
    story: tx(
      'Беговой силуэт 80-х в спокойных тонах. 300 пар, распределяем через запись, одна заявка с аккаунта.',
      'An ’80s running silhouette in quiet tones. 300 pairs, allocated by sign-up, one entry per account.',
    ),
  },
  {
    id: 'coat',
    category: CATEGORY.outer,
    brand: 'ATELIER BRUME',
    name: tx('Плащ «Туман»', 'Trench “Brume”'),
    colorway: tx('Хаки', 'Khaki'),
    price: 42000,
    sale: 'stock',
    edition: 60,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: ['XS'],
    passport: [
      [FIELD.fabric, tx('Хлопок-габардин 100%', '100% cotton gabardine')],
      [FIELD.factory, IVANOVO],
      [FIELD.fit, tx('Свободная, на размер больше', 'Relaxed, sizes up')],
      [FIELD.care, tx('Химчистка', 'Dry clean')],
      [FIELD.lasts, tx('10+ лет', '10+ years')],
    ],
    split: { materials: 36, production: 32, shipping: 6, margin: 26 },
    story: tx(
      'Двубортный плащ из плотного габардина. Кокетка от дождя, глубокие карманы, пуговицы из кориана.',
      'A double-breasted trench in dense gabardine. Storm yoke, deep pockets, Corian buttons.',
    ),
  },
  {
    id: 'hoodie',
    category: CATEGORY.knit,
    brand: 'MONO/MONO',
    name: tx('Худи Heavyweight', 'Heavyweight Hoodie'),
    colorway: tx('Графит', 'Graphite'),
    price: 12500,
    sale: 'stock',
    edition: 200,
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    passport: [
      [FIELD.fabric, tx('Футер 480 г/м², хлопок', '480 gsm cotton fleece')],
      [FIELD.factory, MOSCOW],
      [FIELD.fit, tx('Оверсайз', 'Oversized')],
      [FIELD.care, tx('Стирка 30°, наизнанку', 'Wash at 30°, inside out')],
      [FIELD.lasts, tx('5+ лет', '5+ years')],
    ],
    split: { materials: 30, production: 34, shipping: 8, margin: 28 },
    story: tx(
      'Тяжёлый футер, который держит форму после сотой стирки. Двойной капюшон, без шнурков.',
      'Heavy fleece that holds its shape after the hundredth wash. Double-layer hood, no drawstrings.',
    ),
  },
  {
    id: 'cargo',
    category: CATEGORY.pants,
    brand: 'FIELDHOUSE',
    name: tx('Карго Ripstop', 'Ripstop Cargo'),
    colorway: tx('Олива', 'Olive'),
    price: 14800,
    sale: 'stock',
    edition: 120,
    sizes: ['28', '30', '32', '34', '36'],
    soldOut: ['36'],
    passport: [
      [FIELD.fabric, tx('Рипстоп, хлопок/нейлон', 'Ripstop, cotton/nylon')],
      [FIELD.factory, tx('Санкт-Петербург', 'Saint Petersburg, Russia')],
      [FIELD.fit, FIT_STRAIGHT],
      [FIELD.care, tx('Стирка 40°', 'Wash at 40°')],
      [FIELD.lasts, tx('6+ лет', '6+ years')],
    ],
    split: { materials: 28, production: 36, shipping: 8, margin: 28 },
    story: tx(
      'Карго с шестью карманами, усиленными коленями и регулировкой на щиколотке.',
      'Cargos with six pockets, reinforced knees and adjustable ankles.',
    ),
  },
  {
    id: 'boot',
    category: CATEGORY.shoes,
    brand: 'OSTROG',
    name: tx('Ботинки Derby Hi', 'Derby Hi Boots'),
    colorway: BLACK,
    price: 27500,
    sale: 'stock',
    edition: 80,
    sizes: ['40', '41', '42', '43', '44'],
    soldOut: ['40'],
    passport: [
      [FIELD.upper, tx('Кожа растительного дубления', 'Vegetable-tanned leather')],
      [FIELD.sole, tx('Vibram, гудиер', 'Vibram, Goodyear welt')],
      [FIELD.factory, tx('Кимры', 'Kimry, Russia')],
      [FIELD.fit, FIT_TRUE],
      [FIELD.lasts, tx('15+ лет, перешивается', '15+ years, resoleable')],
    ],
    split: { materials: 38, production: 34, shipping: 6, margin: 22 },
    story: tx(
      'Рантовый метод: подошву можно заменить, а ботинки — носить десять зим.',
      'Welted construction: the sole can be replaced, and the boots will see you through ten winters.',
    ),
  },
  {
    id: 'tee',
    category: CATEGORY.knit,
    brand: 'SÉANCE',
    name: tx('Футболка Logo', 'Logo Tee'),
    colorway: tx('Молочный', 'Milk'),
    price: 4900,
    sale: 'stock',
    edition: 500,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: [],
    passport: [
      [FIELD.fabric, tx('Кулирка 220 г/м²', '220 gsm single jersey')],
      [FIELD.factory, IVANOVO],
      [FIELD.fit, FIT_STRAIGHT],
      [FIELD.care, tx('Стирка 30°', 'Wash at 30°')],
      [FIELD.lasts, tx('4+ года', '4+ years')],
    ],
    split: { materials: 24, production: 30, shipping: 10, margin: 36 },
    story: tx(
      'Базовая футболка с вышитым логотипом. Плотная, не просвечивает.',
      'An essential tee with an embroidered logo. Dense, never see-through.',
    ),
  },
  {
    id: 'beanie',
    category: CATEGORY.acc,
    brand: 'NORRLAND WORKS',
    name: tx('Шапка Merino', 'Merino Beanie'),
    colorway: tx('Оранжевый сигнал', 'Signal orange'),
    price: 4200,
    sale: 'stock',
    edition: 150,
    sizes: ['One size'],
    soldOut: [],
    passport: [
      [FIELD.yarn, tx('Меринос 100%', '100% merino')],
      [FIELD.factory, tx('Петрозаводск', 'Petrozavodsk, Russia')],
      [FIELD.fit, tx('Короткая, по макушке', 'Short, sits on the crown')],
      [FIELD.care, tx('Ручная стирка', 'Hand wash')],
      [FIELD.lasts, tx('6+ лет', '6+ years')],
    ],
    split: { materials: 34, production: 34, shipping: 8, margin: 24 },
    story: tx(
      'Рыбацкая шапка из мериноса — заметная в лесу и в метро.',
      'A merino fisherman beanie — easy to spot in the woods and on the subway.',
    ),
  },
  {
    id: 'bag',
    category: CATEGORY.acc,
    brand: 'MONO/MONO',
    name: tx('Сумка Daypack', 'Daypack Bag'),
    colorway: BLACK,
    price: 9800,
    sale: 'stock',
    edition: 90,
    sizes: ['One size'],
    soldOut: [],
    passport: [
      [FIELD.fabric, tx('Кордура 1000D', '1000D Cordura')],
      [FIELD.factory, MOSCOW],
      [FIELD.volume, tx('14 л', '14 L')],
      [FIELD.care, tx('Протирать влажной тканью', 'Wipe with a damp cloth')],
      [FIELD.lasts, tx('8+ лет', '8+ years')],
    ],
    split: { materials: 30, production: 36, shipping: 8, margin: 26 },
    story: tx(
      'Сумка через плечо, в которую влезает ноутбук на 14". Магнитный замок, водоотталкивающая пропитка.',
      'A shoulder bag that fits a 14" laptop. Magnetic closure, water-repellent finish.',
    ),
  },
] as const satisfies readonly ProductInput[];

export type ProductId = (typeof input)[number]['id'];
export type Product = Omit<ProductInput, 'id'> & { id: ProductId; photo: string };

export const products: readonly Product[] = input.map((product) => ({
  ...product,
  photo: asset(`seance/${product.id}.jpg`),
}));

const productsById = new Map(products.map((product) => [product.id, product]));

export function productById(id: ProductId): Product {
  const product = productsById.get(id);
  if (!product) throw new Error(`Нет товара ${id}`);
  return product;
}

function findDrop(list: readonly Product[]): Product {
  const drop = list.find((product) => product.sale === 'drop');
  if (!drop) throw new Error('В каталоге нет релиза');
  return drop;
}

export const launchProduct = findDrop(products);

export const defaultSize = (product: Pick<Product, 'sizes'>): string | null =>
  product.sizes.length === 1 ? (product.sizes[0] ?? null) : null;
