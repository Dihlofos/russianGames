export default {
  site: {
    title: 'День фигурного катания в Лужниках | 16 января 2027',
    description: 'Массовая тренировка с Ягудиным, Медведевой, Щербаковой и Гуменником. Мастер-классы Тутберидзе и Арутюняна. Бесплатно. Программа и регистрация — на сайте. ',
    keywords: [],
    url: 'https://figureskatingday.sport.mos.ru',
    ogImage: '/images/favicons/favicon.svg',
  },
  navigation: {
    navItems: [
      { label: 'О фестивале', link: '#about' },
      { label: 'Карта', link: '#map' },
      { label: 'Программа', link: '#program' },
      { label: 'Локации', link: '#locations' },
      { label: 'Вопросы и ответы', link: '#faq' },
      { label: 'Контакты', link: '#contact' },
    ],
    images: {
      burger: '/images/burger.svg',
      close: '/images/close.svg',
    },
  },
  footer: {
    contacts: [
      { label: 'По вопросам регистрации', email: 'ano@mossport.ru' },
      { label: 'Для СМИ', email: 'press@moscow.sport' },
    ],
    accreditation: {
      intro: 'Для аккредитации на событие отправьте письмо на электронный адрес со следующей информацией:',
      requirements: [
        'название СМИ и программы, планируемая дата выхода материала;',
        'ФИО корреспондента / всех участников съемочной группы с контактными телефонами.',
      ],
    },
    socials: [
      { label: 'Telegram', icon: '/images/icons/tg.svg', href: 'https://t.me/MoscowSportOfficial' },
      { label: 'ВКонтакте', icon: '/images/icons/vk.svg', href: 'https://vk.com/moscowsportofficial' },
      { label: 'Rutube', icon: '/images/icons/rutube.svg', href: 'https://rutube.ru/channel/24673075' },
      { label: 'MAX', icon: '/images/icons/max.svg', href: 'https://max.ru/MoscowSport' },
    ],
    docs: [
      { href: '/docs/reject_child.pdf', label: 'Согласие родителей на участие несовершеннолетнего' },
      { href: '/docs/reject.pdf', label: 'Согласие на участие и обработку персональных данных' },
      { href: '/docs/policy.pdf', label: 'Политика конфиденциальности' },
    ],
  },
  ui: {
    languageSwitcher: 'Выбор языка',
    menu: 'Меню',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    cookieMessage: 'Продолжая пользоваться сайтом, вы соглашаетесь с условиями обработки cookie-файлов. Это необходимо для качественной работы сайта. Если\u00a0вы\u00a0не\u00a0согласны, то установите специальные настройки в браузере.',
    cookieAccept: 'Ок',
  },
}
