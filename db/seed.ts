import { db } from './index';
import { products } from './schema';

async function seed() {
  console.log('Начинаем заполнение базы данных');

  await db.delete(products);
  console.log('Старые товары удалены');

  const sampleProducts = [
    {
      name: 'Смартфон Galaxy Ultra',
      price: 99990,
      category: 'Электроника',
      description: 'Мощный смартфон с 6.8" дисплеем, 256 ГБ памяти и 108 Мп камерой.',
      image: '/images/1.jpg',
    },
    {
      name: 'Ноутбук ProBook 15',
      price: 74990,
      category: 'Электроника',
      description: '15.6" ноутбук с Intel Core i7, 16 ГБ ОЗУ, SSD 512 ГБ.',
      image: '/images/2.jpg',
    },
    {
      name: 'Беспроводные наушники AirSound',
      price: 12990,
      category: 'Аудио',
      description: 'Шумоподавление, 30 часов работы, Bluetooth 5.2.',
      image: '/images/3.jpg',
    },
    {
      name: 'Фитнес-браслет ActiveBand',
      price: 4990,
      category: 'Спорт',
      description: 'Отслеживание пульса, шагов, сна, водонепроницаемый.',
      image: '/images/4.jpg',
    },
    {
      name: 'Умные часы Watch Pro',
      price: 18990,
      category: 'Электроника',
      description: 'AMOLED-экран, GPS, мониторинг ЭКГ.',
      image: '/images/5.jpg',
    },
    {
      name: 'Клавиатура Mechanical RGB',
      price: 5990,
      category: 'Компьютеры',
      description: 'Механические переключатели, RGB подсветка, USB.',
      image: '/images/6.jpg',
    },
    {
      name: 'Игровая мышь Precision X',
      price: 3990,
      category: 'Компьютеры',
      description: '16000 DPI, 8 программируемых кнопок, RGB.',
      image: '/images/7.jpg',
    },
    {
      name: 'Монитор 27" 4K Ultra',
      price: 27990,
      category: 'Электроника',
      description: '4K IPS, 99% sRGB, HDR10, регулировка высоты.',
      image: '/images/8.jpg',
    },
    {
      name: 'Внешний SSD 1 ТБ',
      price: 12590,
      category: 'Хранение',
      description: 'USB 3.2 Gen 2, скорость до 1000 МБ/с, компактный.',
      image: '/images/9.jpg',
    },
    {
      name: 'Зарядная станция MagCharge',
      price: 3490,
      category: 'Аксессуары',
      description: 'Беспроводная зарядка для телефона, часов, наушников.',
      image: '/images/10.jpg',
    },
  ];

  for (const product of sampleProducts) {
    await db.insert(products).values({
      ...product,
      createdAt: new Date(),
    });
  }

  console.log(`Добавлено ${sampleProducts.length} товаров.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Ошибка при заполнении базы:', err);
  process.exit(1);
});