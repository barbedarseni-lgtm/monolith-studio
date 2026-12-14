export type ObjectTypeId = 'apartment' | 'house' | 'commercial'
export type PackageId = 'planning' | 'full' | 'turnkey'

export interface ProjectItem {
  id: string
  title: string
  category: string
  area: number
  location: string
  year: number
  image: string
  secondaryImage?: string
  imageAlt: string
  aspectClass: string
  colSpanClass: string
  offsetClass?: string
  summary: string
  challenge: string
  solution: string
  materials: string[]
  duration: string
}

export interface StatItem {
  value: string
  label: string
  detail: string
}

export interface ProcessStep {
  number: string
  title: string
  duration: string
  description: string
  deliverable: string
}

export const NAV_LINKS = [
  { href: '#portfolio', label: 'Портфолио' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#process', label: 'Этапы' },
] as const

export const HERO_MEDIA = {
  image:
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2200&q=85',
  alt: 'Минималистичная гостиная с теплыми оштукатуренными стенами, ленточным окном и низкой мягкой группой',
}

export const STUDIO_STATS: StatItem[] = [
  {
    value: '8 лет',
    label: 'Архитектурной практики',
    detail: 'Собственная команда архитекторов, инженеров и комплектаторов в Москве и Санкт-Петербурге.',
  },
  {
    value: '140+',
    label: 'Реализованных объектов',
    detail: 'Частные резиденции, загородные дома и камерные общественные пространства от 65 до 1 200 м².',
  },
  {
    value: '14',
    label: 'Международных премий',
    detail: 'Публикации и награды в профильных изданиях по архитектуре, предметному и интерьерному дизайну.',
  },
]

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'prechistenka-residence',
    title: 'Резиденция на Пречистенке',
    category: 'Квартира',
    area: 215,
    location: 'Москва',
    year: 2025,
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    imageAlt:
      'Двухуровневая минималистичная столовая с облицовкой из светлого камня, стальной лестницей и выходом на террасу',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'lg:col-span-7',
    summary:
      'Двухуровневые апартаменты с открытой столовой, монолитной каменной стеной и консольной лестницей из черненой стали.',
    challenge:
      'Объединить два этажа в цельный спокойный объем, сохранив приватность спального уровня и естественный свет в глубине квартиры.',
    solution:
      'Центральной осью стала стена из крупноформатного светлого известняка и парящая металлическая лестница. Все системы хранения и инженерия интегрированы заподлицо в архитектуру стен.',
    materials: ['Шлифованный известняк', 'Черненая сталь', 'Беленый дуб', 'Льняной текстиль'],
    duration: '11 месяцев',
  },
  {
    id: 'barvikha-house',
    title: 'Дом в Барвихе',
    category: 'Загородный дом',
    area: 420,
    location: 'Подмосковье',
    year: 2025,
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Современный загородный дом с фасадом из темного графитового металла, вертикальных кедровых реек и каменной входной группой',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'lg:col-span-5',
    summary:
      'Загородная резиденция, где графитовая архитектура фасада переходит в теплый интерьер из кедра, сланца и мягкого рассеянного света.',
    challenge:
      'Вписать современный двухэтажный дом в камерный лесной участок так, чтобы архитектура не спорила с природным ландшафтом.',
    solution:
      'Верхний объем оформлен матовыми графитовыми панелями с перфорированными ставнями, а первый этаж раскрыт на сад панорамным остеклением и облицовкой из натурального кедра.',
    materials: ['Анодированный алюминий', 'Термообработанный кедр', 'Колотый сланец', 'Архитектурный бетон'],
    duration: '18 месяцев',
  },
  {
    id: 'khamovniki-apartments',
    title: 'Апартаменты в Хамовниках',
    category: 'Квартира',
    area: 138,
    location: 'Москва',
    year: 2024,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Светлая гостиная в теплых песочных тонах с высокими окнами, графичной галерейной стеной и мебелью из натурального дерева',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'lg:col-span-5',
    offsetClass: 'lg:mt-16',
    summary:
      'Камерное городское пространство для коллекционеров фотографии, построенное вокруг дневного света и тактильных природных фактур.',
    challenge:
      'Создать спокойный фон для частной коллекции черно-белой фотографии, сохранив домашнее тепло и удобство для ежедневной жизни.',
    solution:
      'Стены выполнены в теплой минеральной штукатурке без плинтусов, а мебельная композиция собрана из лаконичных кресел с графитовым каркасом, массива дуба и коньячной кожи.',
    materials: ['Минеральная штукатурка', 'Массив дуба', 'Натуральная кожа', 'Тканый шерстяной ковер'],
    duration: '8 месяцев',
  },
  {
    id: 'quartz-pavilion',
    title: 'Павильон и шоурум Кварц',
    category: 'Коммерция',
    area: 340,
    location: 'Санкт-Петербург',
    year: 2024,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    imageAlt:
      'Открытый архитектурный павильон с монолитным каменным каминным блоком, стеной из натурального дерева и выходом во внутренний двор',
    aspectClass: 'aspect-[16/10]',
    colSpanClass: 'lg:col-span-7',
    summary:
      'Закрытый клиентский салон и жилой шоурум, объединяющий переговорную лаунж-зону, каминную ось и открытую террасу.',
    challenge:
      'Уйти от формата выставочного зала и сформировать атмосферу частного дома, в которой материалы раскрываются в реальном сценарии жизни.',
    solution:
      'Пространство зонировано монолитным каменным порталом и деревянной стеной во всю высоту, без перегородок и лишней мебели. Сдвижное остекление летом объединяет зал с террасой.',
    materials: ['Неполированный травертин', 'Шпон тика', 'Матовое черное стекло', 'Букле молочного оттенка'],
    duration: '10 месяцев',
  },
]

export const OBJECT_TYPES: {
  id: ObjectTypeId
  label: string
  multiplier: number
  timeFactor: number
}[] = [
  { id: 'apartment', label: 'Квартира', multiplier: 1.0, timeFactor: 1.0 },
  { id: 'house', label: 'Загородный дом', multiplier: 1.15, timeFactor: 1.2 },
  { id: 'commercial', label: 'Коммерция', multiplier: 1.25, timeFactor: 1.1 },
]

export const SERVICE_PACKAGES: {
  id: PackageId
  label: string
  baseRatePerSqm: number
  baseWeeks: number
  weeksPer100Sqm: number
  description: string
}[] = [
  {
    id: 'planning',
    label: 'Планировка',
    baseRatePerSqm: 4200,
    baseWeeks: 3,
    weeksPer100Sqm: 1.2,
    description: 'Обмеры, 3 планировочных сценария, эргономика и схема расстановки мебели.',
  },
  {
    id: 'full',
    label: 'Полный дизайн-проект',
    baseRatePerSqm: 9800,
    baseWeeks: 8,
    weeksPer100Sqm: 3.0,
    description: 'Концепция, фотореалистичные визуализации, полный комплект чертежей и ведомости.',
  },
  {
    id: 'turnkey',
    label: 'Под ключ',
    baseRatePerSqm: 16500,
    baseWeeks: 14,
    weeksPer100Sqm: 5.5,
    description: 'Проектирование, комплектация материалами и мебелью, авторский надзор до заселения.',
  },
]

export function calculateEstimate(
  area: number,
  objectType: ObjectTypeId,
  servicePackage: PackageId
) {
  const typeObj = OBJECT_TYPES.find((item) => item.id === objectType) ?? OBJECT_TYPES[0]
  const pkgObj = SERVICE_PACKAGES.find((item) => item.id === servicePackage) ?? SERVICE_PACKAGES[1]

  // Slight volume efficiency for large properties (> 220 m²)
  const scaleDiscount = area > 350 ? 0.92 : area > 220 ? 0.96 : 1.0
  const ratePerSqm = Math.round((pkgObj.baseRatePerSqm * typeObj.multiplier * scaleDiscount) / 100) * 100
  const totalCost = Math.round((area * ratePerSqm) / 10000) * 10000

  const rawWeeks =
    (pkgObj.baseWeeks + ((area - 50) / 100) * pkgObj.weeksPer100Sqm) * typeObj.timeFactor
  const minWeeks = Math.max(2, Math.round(rawWeeks))
  const maxWeeks = minWeeks + Math.max(2, Math.round(minWeeks * 0.25))

  return {
    ratePerSqm,
    totalCost,
    minWeeks,
    maxWeeks,
    typeLabel: typeObj.label,
    packageLabel: pkgObj.label,
  }
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽'
}

export function formatDuration(minWeeks: number, maxWeeks: number): string {
  if (minWeeks >= 12) {
    const minMonths = Math.max(3, Math.round(minWeeks / 4.3))
    const maxMonths = Math.max(minMonths + 1, Math.round(maxWeeks / 4.3))
    return `${minMonths}–${maxMonths} мес.`
  }
  return `${minWeeks}–${maxWeeks} нед.`
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Бриф, обмеры и архитектура плана',
    duration: '2–3 недели',
    description:
      'Изучаем образ жизни, сценарии дня и особенности объекта. Выполняем лазерные обмеры и формируем функциональную планировку без лишних коридоров и случайных углов.',
    deliverable: 'Утвержденный планировочный чертеж и техническое задание',
  },
  {
    number: '02',
    title: 'Визуальная концепция и материалы',
    duration: '4–5 недель',
    description:
      'Выстраиваем палитру, световые сценарии и пропорции каждого помещения. Подбираем реальные образцы камня, дерева, металла и текстиля, собираем фотореалистичные визуализации.',
    deliverable: 'Альбом 3D-визуализаций и карта живых образцов',
  },
  {
    number: '03',
    title: 'Рабочая документация и инженерия',
    duration: '4–6 недель',
    description:
      'Разрабатываем детальные чертежи для строителей и смежных инженеров: электрика, вентиляция, узлы примыканий, развертки стен и эскизы встроенной мебели на заказ.',
    deliverable: 'Полный комплект рабочих чертежей и спецификация бюджета',
  },
  {
    number: '04',
    title: 'Авторский надзор и комплектация',
    duration: 'Весь срок стройки',
    description:
      'Контролируем соответствие работ проекту на объекте, ведем закупки и графики поставок, координируем подрядчиков и завершаем интерьер финальным декорированием.',
    deliverable: 'Полностью готовое пространство к передаче ключей',
  },
]
