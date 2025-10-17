import { ProductCategory, NewsItem, HeroButton } from "@/types";

/**
 * Hero Section Data
 */
export const heroData = {
  title: "Производство и продажа промышленного низковольтного оборудования",
  backgroundImage: "/api/placeholder/1200/400",
  buttons: [
    {
      id: "about",
      label: "О компании",
      href: "/about",
      icon: "arrow",
    },
    {
      id: "contacts",
      label: "Контакты",
      href: "/contacts",
      icon: "arrow",
    },
    {
      id: "documents",
      label: "Документы",
      href: "/documents",
      icon: "arrow",
    },
  ] as HeroButton[],
};

/**
 * News Section Data
 */
export const newsData = {
  title: "Новинки и события",
  items: [
    {
      id: "1",
      title: "Контроль переменного тока с внешним питанием PT-17M1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/1.png",
      logo: "pa",
      type: "news",
      date: "20/03/25",
    },
    {
      id: "2",
      title: "Сигнализатор тревог с 3-мя световыми индикаторами СТ-11М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/2.png",
      logo: "pa",
      type: "news",
      date: "19/03/25",
    },
    {
      id: "3",
      title: "Контроль переменного тока с внешним питанием РТ-17М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/3.png",
      logo: "pa",
      type: "news",
      date: "18/03/25",
    },
    {
      id: "4",
      title: "Контроль переменного тока с внешним питанием РТ-17М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/3.png",
      logo: "pa",
      type: "news",
      date: "17/03/25",
    },
    {
      id: "5",
      title: "Контроль переменного тока с внешним питанием PT-17M1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/1.png",
      logo: "pa",
      type: "news",
      date: "20/03/25",
    },
    {
      id: "6",
      title: "Сигнализатор тревог с 3-мя световыми индикаторами СТ-11М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/2.png",
      logo: "pa",
      type: "news",
      date: "19/03/25",
    },
    {
      id: "7",
      title: "Контроль переменного тока с внешним питанием РТ-17М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/3.png",
      logo: "pa",
      type: "news",
      date: "18/03/25",
    },
    {
      id: "8",
      title: "Контроль переменного тока с внешним питанием РТ-17М1",
      description:
        "Реле тока с выносным датчиком предназначено для контроля тока в электрических цепях",
      image: "/images/products/3.png",
      logo: "pa",
      type: "news",
      date: "17/03/25",
    },
  ] as NewsItem[],
};

/**
 * Products Section Data
 */
export const productsData = {
  title: "Продукция",
  categories: [
    {
      id: "time-relays",
      title: "Реле времени различного назначения",
      children: [
        { id: "time-relays-basic", title: "Реле времени" },
        { id: "daily-relays", title: "Суточные реле времени" },
        { id: "weekly-relays", title: "Недельные реле времени" },
      ],
    },
    {
      id: "control-protection-relays",
      title: "Реле контроля и защиты, реле указательные",
      children: [
        { id: "voltage-relays", title: "Реле напряжения" },
        { id: "current-relays", title: "Реле тока" },
        { id: "photo-relays", title: "Фотореле" },
        { id: "phase-control-relays", title: "Реле контроля фаз" },
        { id: "temperature-relays", title: "Реле температурные" },
        { id: "indicating-relays", title: "Реле указательные" },
        {
          id: "level-humidity-relays",
          title: "Реле контроля: уровня жидкости, влажности, CO2",
        },
      ],
    },
    {
      id: "protection-devices",
      title: "Устройства защиты, автоматические выключатели",
      children: [
        { id: "rcd", title: "Устройства защитного отключения" },
        { id: "protection-devices", title: "Устройства защиты" },
        { id: "circuit-breakers", title: "Автоматические выключатели" },
        {
          id: "accessories",
          title: "Принадлежности к автоматическим выключателям, УЗО и др.",
        },
      ],
    },
    {
      id: "switches-sensors",
      title: "Выключатели, датчики бесконтактные",
      children: [
        { id: "contactless-sensors", title: "Датчики бесконтактные" },
        {
          id: "buttons-switches",
          title: "Кнопки, переключатели, посты управления",
        },
        {
          id: "disconnectors",
          title: "Выключатели-разъединители, кулачковые переключатели",
        },
        { id: "limit-switches", title: "Выключатели конечные" },
        {
          id: "package-switches",
          title: "Выключатели пакетные, выключатели нагрузки",
        },
      ],
    },
    {
      id: "signaling-materials",
      title: "Сигнальная арматура, монтажные материалы",
      children: [
        { id: "terminals", title: "Изолированные наконечники и гильзы" },
        { id: "heat-shrink", title: "Термоусадочная трубка" },
        { id: "cable-ties", title: "Кабельные стяжки" },
        { id: "signaling-equipment", title: "Сигнальная арматура" },
        { id: "cable-marking", title: "Кабельная маркировка" },
      ],
    },
    {
      id: "cabinets-boxes",
      title: "Шкафы, щиты, боксы из пластика, полиэстера, металла",
    },
    {
      id: "electrical-cabinet-accessories",
      title:
        "Принадлежности для электрических шкафов, блоки зажимов, зажимы наборные, клеммы",
    },
  ] as ProductCategory[],
};

/**
 * Footer Data
 */
export const footerData = {
  copyright: "© 2000-2025, «Реле и Автоматика»",
  disclaimer:
    "Вся представленная на сайте информация, касающаяся технических характеристик, наличия на складе, стоимости товаров, носит информационный характер и ни при каких условиях не является публичной офертой",
};

/**
 * Search Configurations
 */
export const searchConfigs = {
  header: {
    placeholder: "Поиск",
  },
  products: {
    placeholder: "Поиск по названию, номеру, спецификациям",
  },
};
