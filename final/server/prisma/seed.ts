// Начальные данные: 10 горных систем, 16 альпинистов и 40 вершин.
// Запуск: npm run db:seed (старые записи удаляются).
import { prisma } from '../src/db'

const ranges = {
  himalaya: { name: 'Гималаи', description: 'Самая высокая горная система мира: здесь девять из четырнадцати восьмитысячников, включая Эверест.' },
  karakoram: { name: 'Каракорум', description: 'Горная система на стыке Пакистана, Индии и Китая с самыми крупными ледниками за пределами полярных областей.' },
  'pamir-tianshan': { name: 'Памир и Тянь-Шань', description: 'Высочайшие горы Средней Азии; на Памире и Тянь-Шане находятся все пять семитысячников бывшего СССР.' },
  caucasus: { name: 'Кавказ', description: 'Горная система между Чёрным и Каспийским морями, где стоит Эльбрус — высочайшая вершина Европы.' },
  alps: { name: 'Альпы', description: 'Самые известные горы Европы и родина альпинизма.' },
  andes: { name: 'Анды', description: 'Самая длинная горная цепь мира — около 7000 км вдоль западного побережья Южной Америки.' },
  'north-america': { name: 'Горы Северной Америки', description: 'Аляскинский хребет, горы Святого Ильи и Каскадные горы.' },
  africa: { name: 'Горы Африки', description: 'Одиночные вулканы Восточной Африки со снегом и ледниками рядом с экватором.' },
  siberia: { name: 'Сибирь и Дальний Восток', description: 'Алтай и вулканы Камчатки.' },
  other: { name: 'Другие вершины мира', description: 'Высочайшие вершины Антарктиды, Океании и Японии.' },
}

const climbers = {
  hillary: { name: 'Эдмунд Хиллари', country: 'Новая Зеландия', birthYear: 1919, deathYear: 2008, bio: 'Вместе с шерпой Тенцингом Норгеем первым поднялся на Эверест 29 мая 1953 года.' },
  lacedelli: { name: 'Лино Ласеделли', country: 'Италия', birthYear: 1925, deathYear: 2009, bio: 'Вместе с Акилле Компаньони первым поднялся на К2 в 1954 году.' },
  brown: { name: 'Джо Браун', country: 'Великобритания', birthYear: 1930, deathYear: 2020, bio: 'Вместе с Джорджем Бэндом первым поднялся на Канченджангу в 1955 году.' },
  terray: { name: 'Лионель Террай', country: 'Франция', birthYear: 1921, deathYear: 1965, bio: 'Один из сильнейших французских альпинистов: первые восхождения на Макалу и Фицрой.' },
  herzog: { name: 'Морис Эрцог', country: 'Франция', birthYear: 1919, deathYear: 2012, bio: 'Руководитель экспедиции, впервые покорившей восьмитысячник — Аннапурну (1950).' },
  buhl: { name: 'Герман Буль', country: 'Австрия', birthYear: 1924, deathYear: 1957, bio: 'В одиночку поднялся на Нанга-Парбат в 1953 году; первый на Броуд-Пик (1957).' },
  diemberger: { name: 'Курт Димбергер', country: 'Австрия', birthYear: 1932, deathYear: null, bio: 'Участник первых восхождений на два восьмитысячника — Броуд-Пик и Дхаулагири.' },
  whymper: { name: 'Эдвард Уимпер', country: 'Великобритания', birthYear: 1840, deathYear: 1911, bio: 'Первым поднялся на Маттерхорн (1865), позже — на Чимборасо (1880).' },
  balmat: { name: 'Жак Бальма', country: 'Франция', birthYear: 1762, deathYear: 1834, bio: 'Вместе с врачом Мишелем Паккаром первым поднялся на Монблан в 1786 году.' },
  zurbriggen: { name: 'Маттиас Цурбригген', country: 'Швейцария', birthYear: 1856, deathYear: 1917, bio: 'Горный гид, в 1897 году первым поднялся на Аконкагуа.' },
  meyer: { name: 'Ханс Майер', country: 'Германия', birthYear: 1858, deathYear: 1929, bio: 'Вместе с Людвигом Пуртшеллером первым поднялся на Килиманджаро в 1889 году.' },
  abalakov: { name: 'Евгений Абалаков', country: 'СССР', birthYear: 1907, deathYear: 1948, bio: 'В 1933 году первым поднялся на высочайшую вершину СССР — пик Сталина (ныне пик Исмоила Сомони).' },
  freshfield: { name: 'Дуглас Фрешфилд', country: 'Великобритания', birthYear: 1845, deathYear: 1934, bio: 'Исследователь Кавказа, в 1868 году первым поднялся на Казбек.' },
  harrer: { name: 'Генрих Харрер', country: 'Австрия', birthYear: 1912, deathYear: 2006, bio: 'Автор книги «Семь лет в Тибете»; в 1962 году первым поднялся на Пунчак-Джая.' },
  mackinder: { name: 'Хэлфорд Маккиндер', country: 'Великобритания', birthYear: 1861, deathYear: 1947, bio: 'Географ, в 1899 году первым поднялся на гору Кения.' },
  stuck: { name: 'Хадсон Стак', country: 'США', birthYear: 1863, deathYear: 1920, bio: 'Руководитель экспедиции, впервые поднявшейся на Денали в 1913 году.' },
}

type RangeKey = keyof typeof ranges
type ClimberKey = keyof typeof climbers

interface MountainSeed {
  name: string
  range: RangeKey
  country: string
  elevation: number
  lat: number
  lon: number
  firstAscentYear?: number
  climber?: ClimberKey
  description?: string
}

const mountains: MountainSeed[] = [
  { name: 'Эверест (Джомолунгма)', range: 'himalaya', country: 'Непал, Китай', elevation: 8849, lat: 27.9881, lon: 86.925, firstAscentYear: 1953, climber: 'hillary', description: 'Высочайшая вершина Земли. На вершине почти всегда сильный ветер, а температура зимой опускается ниже −35 °C.' },
  { name: 'Канченджанга', range: 'himalaya', country: 'Непал, Индия', elevation: 8586, lat: 27.7025, lon: 88.1475, firstAscentYear: 1955, climber: 'brown' },
  { name: 'Лхоцзе', range: 'himalaya', country: 'Непал, Китай', elevation: 8516, lat: 27.9617, lon: 86.9333, firstAscentYear: 1956 },
  { name: 'Макалу', range: 'himalaya', country: 'Непал, Китай', elevation: 8485, lat: 27.8897, lon: 87.0889, firstAscentYear: 1955, climber: 'terray' },
  { name: 'Чо-Ойю', range: 'himalaya', country: 'Непал, Китай', elevation: 8188, lat: 28.0942, lon: 86.6608, firstAscentYear: 1954 },
  { name: 'Дхаулагири', range: 'himalaya', country: 'Непал', elevation: 8167, lat: 28.6967, lon: 83.4875, firstAscentYear: 1960, climber: 'diemberger' },
  { name: 'Нанга-Парбат', range: 'himalaya', country: 'Пакистан', elevation: 8126, lat: 35.2375, lon: 74.5892, firstAscentYear: 1953, climber: 'buhl' },
  { name: 'Аннапурна', range: 'himalaya', country: 'Непал', elevation: 8091, lat: 28.5961, lon: 83.8203, firstAscentYear: 1950, climber: 'herzog' },
  { name: 'Ама-Даблам', range: 'himalaya', country: 'Непал', elevation: 6812, lat: 27.8617, lon: 86.8614, firstAscentYear: 1961 },
  { name: 'К2 (Чогори)', range: 'karakoram', country: 'Пакистан, Китай', elevation: 8611, lat: 35.8825, lon: 76.5133, firstAscentYear: 1954, climber: 'lacedelli', description: 'Вторая по высоте гора мира и одна из самых сложных для восхождения: крутые склоны и частые бури.' },
  { name: 'Гашербрум I', range: 'karakoram', country: 'Пакистан, Китай', elevation: 8080, lat: 35.7247, lon: 76.6964, firstAscentYear: 1958 },
  { name: 'Броуд-Пик', range: 'karakoram', country: 'Пакистан, Китай', elevation: 8051, lat: 35.8106, lon: 76.5681, firstAscentYear: 1957, climber: 'buhl' },
  { name: 'Пик Исмоила Сомони', range: 'pamir-tianshan', country: 'Таджикистан', elevation: 7495, lat: 38.9417, lon: 72.0153, firstAscentYear: 1933, climber: 'abalakov' },
  { name: 'Пик Победы', range: 'pamir-tianshan', country: 'Киргизия, Китай', elevation: 7439, lat: 42.0353, lon: 80.1253, firstAscentYear: 1956 },
  { name: 'Пик Ленина', range: 'pamir-tianshan', country: 'Киргизия, Таджикистан', elevation: 7134, lat: 39.3433, lon: 72.8775, firstAscentYear: 1928 },
  { name: 'Хан-Тенгри', range: 'pamir-tianshan', country: 'Казахстан, Киргизия, Китай', elevation: 7010, lat: 42.2111, lon: 80.1747, firstAscentYear: 1931 },
  { name: 'Эльбрус', range: 'caucasus', country: 'Россия', elevation: 5642, lat: 43.3499, lon: 42.4453, firstAscentYear: 1874, description: 'Спящий вулкан с двумя вершинами, высочайшая точка России и Европы.' },
  { name: 'Шхара', range: 'caucasus', country: 'Грузия, Россия', elevation: 5193, lat: 42.9997, lon: 43.1131, firstAscentYear: 1888 },
  { name: 'Казбек', range: 'caucasus', country: 'Грузия, Россия', elevation: 5054, lat: 42.6997, lon: 44.5181, firstAscentYear: 1868, climber: 'freshfield' },
  { name: 'Ушба', range: 'caucasus', country: 'Грузия', elevation: 4710, lat: 43.1272, lon: 42.6672, firstAscentYear: 1888 },
  { name: 'Монблан', range: 'alps', country: 'Франция, Италия', elevation: 4806, lat: 45.8326, lon: 6.8652, firstAscentYear: 1786, climber: 'balmat', description: 'Высочайшая вершина Альп. С восхождения на Монблан в 1786 году принято отсчитывать историю альпинизма.' },
  { name: 'Маттерхорн', range: 'alps', country: 'Швейцария, Италия', elevation: 4478, lat: 45.9763, lon: 7.6586, firstAscentYear: 1865, climber: 'whymper', description: 'Знаменитая четырёхгранная пирамида на границе Швейцарии и Италии.' },
  { name: 'Айгер', range: 'alps', country: 'Швейцария', elevation: 3967, lat: 46.5775, lon: 8.0053, firstAscentYear: 1858 },
  { name: 'Гросглокнер', range: 'alps', country: 'Австрия', elevation: 3798, lat: 47.0742, lon: 12.6947, firstAscentYear: 1800 },
  { name: 'Цугшпитце', range: 'alps', country: 'Германия, Австрия', elevation: 2962, lat: 47.4211, lon: 10.9853, firstAscentYear: 1820 },
  { name: 'Аконкагуа', range: 'andes', country: 'Аргентина', elevation: 6961, lat: -32.6532, lon: -70.0109, firstAscentYear: 1897, climber: 'zurbriggen', description: 'Высочайшая вершина Южной Америки и обоих полушарий за пределами Азии.' },
  { name: 'Охос-дель-Саладо', range: 'andes', country: 'Аргентина, Чили', elevation: 6893, lat: -27.1092, lon: -68.5414, firstAscentYear: 1937 },
  { name: 'Уаскаран', range: 'andes', country: 'Перу', elevation: 6768, lat: -9.1222, lon: -77.6042, firstAscentYear: 1932 },
  { name: 'Чимборасо', range: 'andes', country: 'Эквадор', elevation: 6263, lat: -1.4692, lon: -78.8175, firstAscentYear: 1880, climber: 'whymper', description: 'Из-за формы Земли вершина Чимборасо — самая удалённая от центра Земли точка поверхности.' },
  { name: 'Фицрой', range: 'andes', country: 'Аргентина, Чили', elevation: 3405, lat: -49.2714, lon: -73.0431, firstAscentYear: 1952, climber: 'terray' },
  { name: 'Денали', range: 'north-america', country: 'США (Аляска)', elevation: 6190, lat: 63.0692, lon: -151.007, firstAscentYear: 1913, climber: 'stuck', description: 'Высочайшая гора Северной Америки, известная суровой погодой и сильными морозами.' },
  { name: 'Логан', range: 'north-america', country: 'Канада', elevation: 5959, lat: 60.5672, lon: -140.4053, firstAscentYear: 1925 },
  { name: 'Рейнир', range: 'north-america', country: 'США', elevation: 4392, lat: 46.8528, lon: -121.7603, firstAscentYear: 1870 },
  { name: 'Килиманджаро', range: 'africa', country: 'Танзания', elevation: 5895, lat: -3.0674, lon: 37.3556, firstAscentYear: 1889, climber: 'meyer', description: 'Высочайшая гора Африки — вулкан со снежной шапкой почти у экватора.' },
  { name: 'Кения', range: 'africa', country: 'Кения', elevation: 5199, lat: -0.1521, lon: 37.3084, firstAscentYear: 1899, climber: 'mackinder' },
  { name: 'Ключевская Сопка', range: 'siberia', country: 'Россия (Камчатка)', elevation: 4754, lat: 56.0567, lon: 160.6383, firstAscentYear: 1788 },
  { name: 'Белуха', range: 'siberia', country: 'Россия, Казахстан', elevation: 4506, lat: 49.8075, lon: 86.5889, firstAscentYear: 1914 },
  { name: 'Массив Винсон', range: 'other', country: 'Антарктида', elevation: 4892, lat: -78.5254, lon: -85.6171, firstAscentYear: 1966 },
  { name: 'Пунчак-Джая', range: 'other', country: 'Индонезия', elevation: 4884, lat: -4.0833, lon: 137.1833, firstAscentYear: 1962, climber: 'harrer' },
  { name: 'Фудзияма', range: 'other', country: 'Япония', elevation: 3776, lat: 35.3606, lon: 138.7274, description: 'Символ Японии — почти правильный конус спящего вулкана.' },
]

async function main() {
  // Сначала удаляем вершины: они ссылаются на системы и альпинистов
  await prisma.mountain.deleteMany()
  await prisma.climber.deleteMany()
  await prisma.range.deleteMany()

  // Создаём горные системы и альпинистов и запоминаем их id
  const rangeIds = {} as Record<RangeKey, number>
  for (const [key, data] of Object.entries(ranges)) {
    const range = await prisma.range.create({ data })
    rangeIds[key as RangeKey] = range.id
  }

  const climberIds = {} as Record<ClimberKey, number>
  for (const [key, data] of Object.entries(climbers)) {
    const climber = await prisma.climber.create({ data })
    climberIds[key as ClimberKey] = climber.id
  }

  for (const { range, climber, ...data } of mountains) {
    await prisma.mountain.create({
      data: {
        ...data,
        rangeId: rangeIds[range],
        climberId: climber ? climberIds[climber] : null,
      },
    })
  }

  console.log(`Готово: ${Object.keys(ranges).length} горных систем, ${Object.keys(climbers).length} альпинистов, ${mountains.length} вершин`)
}

main().finally(() => prisma.$disconnect())
