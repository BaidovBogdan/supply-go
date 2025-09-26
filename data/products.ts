import { Product, SortConfig } from '../types/product';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Coca-Cola',
    additionalInfo: '12x0.3L',
    image: require('../assets/images/03Cola.jpg'),
    manufacturer: 'ООО КокаКола Бишкек',
    price: 1120,
    originalPrice: 1250,
    discount: 10,
    category: 'Напитки',
    isPopular: true,
    rating: 4.8,
    reviewsCount: 245,
    description:
      'Классический освежающий напиток Coca-Cola в удобных банках 0.3л. Идеально подходит для продажи в розницу.',
    ingredients:
      'Вода, сахар, диоксид углерода, краситель E150d, регулятор кислотности, натуральные ароматизаторы',
    nutritionalInfo: 'Энергетическая ценность: 42 ккал/100мл, углеводы: 10.6г',
    weight: '3.6 кг',
    expiryDate: '12.2025',
    barcode: '5449000131805',
  },
  {
    id: '2',
    name: 'Coca-Cola',
    additionalInfo: '9x1.5L',
    image: require('../assets/images/15Cola.jpg'),
    manufacturer: 'ООО КокаКола Бишкек',
    price: 890,
    category: 'Напитки',
    isPopular: false,
    rating: 4.7,
    reviewsCount: 156,
    description:
      'Большие бутылки Coca-Cola 1.5л для семейного потребления и HoReCa сегмента.',
    ingredients:
      'Вода, сахар, диоксид углерода, краситель E150d, регулятор кислотности, натуральные ароматизаторы',
    nutritionalInfo: 'Энергетическая ценность: 42 ккал/100мл, углеводы: 10.6г',
    weight: '13.5 кг',
    expiryDate: '01.2026',
    barcode: '5449000131812',
  },
  {
    id: '3',
    name: "Lay's",
    additionalInfo: '10x140g',
    image: require('../assets/images/lays.jpg'),
    manufacturer: 'ООО Фрито-Лей',
    price: 289,
    originalPrice: 340,
    discount: 15,
    category: 'Снеки',
    isPopular: true,
    rating: 4.6,
    reviewsCount: 312,
    description:
      "Хрустящий картофельный снек Lay's с натуральным вкусом. Популярный товар для всех возрастов.",
    ingredients:
      'Картофель, растительное масло, соль, усилитель вкуса E621, натуральные ароматизаторы',
    nutritionalInfo:
      'Энергетическая ценность: 510 ккал/100г, жиры: 30г, углеводы: 53г',
    weight: '1.4 кг',
    expiryDate: '08.2025',
    barcode: '7622210951557',
  },
  {
    id: '4',
    name: 'Milka',
    additionalInfo: '10x100g',
    image: require('../assets/images/milka.jpg'),
    manufacturer: 'ООО Монделиз Киргизстан',
    price: 720,
    category: 'Сладости',
    isPopular: true,
    rating: 4.9,
    reviewsCount: 421,
    description:
      'Нежный молочный шоколад Milka из альпийского молока. Идеальное лакомство для всей семьи.',
    ingredients:
      'Сахар, масло какао, сухое молоко, какао тертое, эмульгатор соевый лецитин, ароматизатор ванилин',
    nutritionalInfo:
      'Энергетическая ценность: 534 ккал/100г, жиры: 30г, углеводы: 56г, белки: 7г',
    weight: '1.0 кг',
    expiryDate: '04.2025',
    barcode: '7622210633507',
  },
];

export const CATEGORIES = ['Все', 'Напитки', 'Снеки', 'Сладости'];

export const SORT_OPTIONS: SortConfig[] = [
  { label: 'По названию', value: 'name' },
  { label: 'По цене (возр.)', value: 'price_asc' },
  { label: 'По цене (убыв.)', value: 'price_desc' },
];
