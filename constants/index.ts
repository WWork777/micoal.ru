// Navigation menu items
export const MENU_ITEMS = [
  { name: 'Главная', href: '/' },
  { name: 'О нас', href: '/about' },
  { name: 'Портфолио', href: '/portfolio' },
  { name: 'Контакты', href: '/contact' }
]

// Company information
export const COMPANY_INFO = {
  name: 'Micoal',
  description: 'Специалисты по автоматизации и разработке под микроконтроллеры',
  email: 'info@micoal.com',
  supportEmail: 'support@micoal.com',
  phone: '+7 (999) 123-45-67',
  officePhone: '+7 (495) 123-45-67',
  address: 'Москва, ул. Тверская, 1',
  office: 'Бизнес-центр "Москва"',
  workingHours: {
    weekdays: 'Пн-Пт: 9:00 - 18:00',
    weekend: 'Сб-Вс: 10:00 - 16:00'
  }
}

// Social media links
export const SOCIAL_LINKS = {
  facebook: '#',
  twitter: '#',
  instagram: '#',
  linkedin: '#',
  github: '#'
}

// Features list
export const FEATURES = [
  {
    icon: 'Code',
    title: 'Разработка под МК',
    description: 'Arduino, ESP32, STM32, Raspberry Pi'
  },
  {
    icon: 'Palette',
    title: 'Автоматизация теплиц',
    description: 'Системы контроля климата и полива'
  },
  {
    icon: 'Zap',
    title: 'Умные дома',
    description: 'Интеграция IoT устройств и датчиков'
  },
  {
    icon: 'Shield',
    title: 'ПАК для петрографии',
    description: 'Автоматизированный анализ коксующихся углей'
  },
  {
    icon: 'Smartphone',
    title: 'Мобильные приложения',
    description: 'Управление системами через смартфон'
  },
  {
    icon: 'Globe',
    title: 'Веб-интерфейсы',
    description: 'Мониторинг и управление через браузер'
  }
]

// Statistics
export const STATS = [
  { number: '1', label: 'Реализованный ПАК' },
  { number: '10+', label: 'Систем автоматизации' },
  { number: '24/7', label: 'Мониторинг' },
  { number: '2+', label: 'Года опыта' }
]

// Contact form subjects
export const CONTACT_SUBJECTS = [
  { value: 'pak-development', label: 'ПАК для петрографии' },
  { value: 'greenhouse-automation', label: 'Автоматизация теплиц' },
  { value: 'smart-home', label: 'Умный дом' },
  { value: 'iot-solutions', label: 'IoT решения' },
  { value: 'consultation', label: 'Консультация' },
  { value: 'other', label: 'Другое' }
]

// Portfolio categories
export const PORTFOLIO_CATEGORIES = [
  'All',
  'ПАК',
  'Теплицы',
  'Умный дом',
  'IoT',
  'Промышленность'
]

// Color scheme
export const COLORS = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  secondary: {
    50: '#fdf4ff',
    100: '#fae8ff',
    200: '#f5d0fe',
    300: '#f0abfc',
    400: '#e879f9',
    500: '#d946ef',
    600: '#c026d3',
    700: '#a21caf',
    800: '#86198f',
    900: '#701a75',
  }
} 