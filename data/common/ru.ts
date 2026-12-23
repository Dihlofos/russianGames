export default {
  site: {
    title: 'Русские игры | Фестиваль народного спорта',
    description: 'Традиционные русские игры, богатырские состязания, народные ремесла и выступления ICEGERGERT и FEDUK. 30 января в «Лужниках». Вход свободный.',
    keywords: [],
    url: 'https://russiangames.sport.mos.ru',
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
  },
  docs: {
    parentalConsent: { href: '/docs/reject_child.pdf', label: 'Согласие родителей на участие несовершеннолетнего' },
    participationConsent: { href: '/docs/reject.pdf', label: 'Согласие на участие и обработку персональных данных' },
    privacyPolicy: {
      href: '/docs/policy2.pdf',
      label: 'Политика конфиденциальности',
      cookieLinkLabel: 'условиями обработки cookie-файлов',
    },
  },
  ui: {
    languageSwitcher: 'Выбор языка',
    menu: 'Меню',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    cookieMessage: 'Продолжая пользоваться сайтом, вы соглашаетесь с\u00a0{policyLink}. Это необходимо для качественной работы сайта. Если\u00a0вы\u00a0не\u00a0согласны, то\u00a0установите специальные настройки в\u00a0браузере.',
    cookieAccept: 'Ок',
  },
}
