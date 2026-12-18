/**
 * Весь маркетинговый текст лендинга NutriOS.
 * Тексты переведены с утверждённой англоязычной спецификации (SPEC.md).
 * Не добавляйте сюда отзывы, цифры пользователей, рейтинги или медицинские обещания.
 */

export interface NavLink {
  id: string
  label: string
  /** id секции, к которой ведёт ссылка */
  target: SectionId
}

export type FeatureId = 'planning' | 'profile' | 'assistant' | 'grocery' | 'recipes' | 'journal'
export type StepId = 'about-you' | 'profile' | 'plan' | 'adapt'

export type SectionId =
  | 'problem'
  | 'product'
  | 'features'
  | 'how-it-works'
  | 'app-preview'
  | 'scenarios'
  | 'about'
  | 'waitlist'

export const sectionIds = {
  problem: 'problem',
  product: 'product',
  features: 'features',
  howItWorks: 'how-it-works',
  appPreview: 'app-preview',
  scenarios: 'scenarios',
  safety: 'about',
  waitlist: 'waitlist',
} as const satisfies Record<string, SectionId>

/**
 * Юридические и контактные ссылки. Пока адреса не предоставлены, значения `null`:
 * в интерфейсе они отображаются как «скоро», а не как рабочие ссылки.
 * Это зависимость релиза — заполните перед запуском.
 */
export const legal: {
  privacyPolicyUrl: string | null
  termsUrl: string | null
  contactUrl: string | null
} = {
  privacyPolicyUrl: null,
  termsUrl: null,
  contactUrl: null,
}

export const landingContent = {
  brand: {
    name: 'NutriOS',
    tagline: 'Персональная ОС для питания',
  },

  a11y: {
    skipLink: 'Перейти к основному содержанию',
    mainNav: 'Основная навигация',
    footerNav: 'Навигация по странице',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    homeLink: 'NutriOS, на начало страницы',
  },

  nav: {
    links: [
      { id: 'nav-product', label: 'Продукт', target: sectionIds.product },
      { id: 'nav-features', label: 'Возможности', target: sectionIds.features },
      { id: 'nav-how', label: 'Как это работает', target: sectionIds.howItWorks },
      { id: 'nav-about', label: 'О проекте', target: sectionIds.safety },
    ] satisfies NavLink[],
    cta: 'Получить ранний доступ',
    /** Короткая подпись кнопки в шапке на экранах уже 560px */
    ctaShort: 'Записаться',
  },

  hero: {
    eyebrow: 'Персональная ОС для питания',
    title: 'Питание лучше. Догадок меньше.',
    description:
      'Выстройте режим питания вокруг своих целей, предпочтений и повседневной жизни.',
    cta: 'Получить ранний доступ',
    secondaryCta: 'Посмотреть продукт',
    note: 'Велнес и просвещение о питании для повседневной жизни.',
    /** Строка фактов под кнопками: что именно входит в продукт */
    facts: ['План на день и 7 дней вперёд', 'Список покупок', 'Дневник питания'],
    previewLabel: 'Концепт интерфейса',
  },

  problem: {
    title: 'Здоровое питание не должно быть сложным.',
    /** Утверждение для момента «слова загораются»: часть в strong подсвечивается акцентом */
    statement: {
      before:
        'Каждый день решать, что поесть. Следовать планам, которые не знают ваших вкусов. Терять режим, когда меняется неделя. И держать рецепты, списки и заметки',
      strong: 'в разных местах.',
    },
    photoAlt: 'Деревянный ящик с морковью, красным луком и свёклой на серых досках',
  },

  philosophy: {
    title: 'Одна система. Устроена вокруг вас.',
    description:
      'NutriOS объединяет ваш контекст питания, чтобы упростить повседневные решения о еде.',
    diagram: {
      alt: 'Цели, предпочтения, история питания и повседневный контекст сходятся в NutriOS и превращаются в план на неделю.',
      core: 'NutriOS',
      output: { label: 'План на неделю', meta: 'идеи блюд' },
      inputs: [
        { id: 'goals', icon: 'ui:target', label: 'Цели', sub: 'чего вы хотите' },
        { id: 'preferences', icon: 'ui:heart', label: 'Предпочтения', sub: 'что любите' },
        { id: 'history', icon: 'ui:history', label: 'История', sub: 'что уже ели' },
        { id: 'context', icon: 'ui:sun', label: 'Распорядок', sub: 'время и бюджет' },
      ],
    },
    note: 'Всю информацию вы добавляете сами. NutriOS не подключается к вашему календарю, медицинским данным или геолокации.',
  },

  features: {
    title: 'Шесть модулей первой версии.',
    note: 'Модули, которые мы проектируем для первой версии NutriOS.',
    items: [
      {
        id: 'planning',
        title: 'Умное планирование питания',
        description: 'Планы на день и неделю, которые учитывают ваши предпочтения и распорядок.',
      },
      {
        id: 'profile',
        title: 'Профиль питания',
        description: 'Цели, вкусы и важные для вас ограничения в одном месте.',
      },
      {
        id: 'assistant',
        title: 'AI-ассистент',
        description: 'Понятные образовательные ответы на общие вопросы о еде.',
      },
      {
        id: 'grocery',
        title: 'Список покупок',
        description: 'Ингредиенты из плана собираются в практичный список.',
      },
      {
        id: 'recipes',
        title: 'Поиск рецептов',
        description: 'Идеи блюд и альтернативы под ваши вкусы.',
      },
      {
        id: 'journal',
        title: 'Дневник питания',
        description: 'Записи приёмов пищи и ваши повседневные привычки.',
      },
    ] satisfies Array<{ id: FeatureId; title: string; description: string }>,
  },

  howItWorks: {
    title: 'Четыре шага от анкеты до плана.',
    badge: 'Так будет устроен продукт',
    stepLabel: 'Шаг',
    note: 'NutriOS в разработке. Ниже задуманный сценарий первого знакомства с приложением.',
    steps: [
      {
        id: 'about-you',
        title: 'Расскажите о себе',
        description: 'Поделитесь своими целями и предпочтениями.',
        visualLabel: 'Экран анкеты: выбор целей',
      },
      {
        id: 'profile',
        title: 'Соберите профиль',
        description: 'Добавьте пищевые предпочтения, ограничения и повседневный контекст.',
        visualLabel: 'Экран профиля: предпочтения и распорядок',
      },
      {
        id: 'plan',
        title: 'Изучите свой план',
        description: 'Получайте идеи блюд, которые вписываются в ваш распорядок.',
        visualLabel: 'Экран плана на день',
      },
      {
        id: 'adapt',
        title: 'Отслеживайте и адаптируйте',
        description: 'История питания и ваши отзывы помогают уточнять будущие планы.',
        visualLabel: 'Экран дневника с отзывом о блюде',
      },
    ] satisfies Array<{ id: StepId; title: string; description: string; visualLabel: string }>,
  },

  appPreview: {
    title: 'Ваше питание в одном месте.',
    description:
      'Единое пространство, чтобы планировать еду, понимать свои привычки и принимать повседневные решения о питании.',
    label: 'Концепт продукта',
    disclaimer:
      'Это макет будущего интерфейса с вымышленными данными. Приложение пока недоступно.',
    figureLabel:
      'Концепт панели NutriOS с вымышленными данными: план питания на день, дневник, подсказка ассистента и профиль.',
  },

  scenarios: {
    title: 'Для реальной жизни, а не идеального режима.',
    items: [
      {
        id: 'busy',
        title: 'Загруженный день',
        description: 'График забит. Найдите идеи блюд, которые требуют меньше готовки.',
        photo: 'f83080792',
        photoAlt: 'Два контейнера с рисом, нутом, овощным рагу и авокадо',
        width: 960,
        height: 768,
      },
      {
        id: 'changing',
        title: 'Планы изменились',
        description: 'Неделя пошла не по плану? Скорректируйте идеи блюд, не начиная с нуля.',
        photo: 'f83080789',
        photoAlt: 'Четыре контейнера с фалафелем, картофелем, рисом и овощами',
        width: 960,
        height: 722,
      },
      {
        id: 'preferences',
        title: 'Другие предпочтения',
        description: 'Найдите альтернативы, которые лучше подходят вашим вкусам.',
        photo: 'f83080795',
        photoAlt: 'Банки с чиа-пудингом, гранолой, ягодами и рисом',
        width: 1280,
        height: 962,
      },
    ],
  },

  safety: {
    title: 'Персональная поддержка. Чёткие границы.',
    points: [
      { id: 'education', title: 'Общее просвещение о питании' },
      { id: 'planning', title: 'Помощь в планировании повседневного питания' },
      { id: 'preferences', title: 'Учёт предпочтений, которые вы указали сами' },
      { id: 'transparent', title: 'Прозрачная немедицинская информация' },
    ] satisfies Array<{ id: string; title: string }>,
    photoAlt: 'Плетёная корзина со спаржей, авокадо, перцем и помидорами черри',
    disclaimerTitle: 'Важно знать',
    disclaimer:
      'NutriOS предоставляет общую информацию о питании и помощь в планировании приёмов пищи. Это не медицинский сервис: он не диагностирует, не лечит, не излечивает и не предотвращает заболевания. Материалы носят информационный характер и не заменяют консультацию квалифицированного специалиста.',
    professionalTitle: 'Когда стоит обратиться к специалисту',
    professional:
      'Если у вас есть диагностированное заболевание, беременность, расстройство пищевого поведения, серьёзная аллергия или сложные ограничения в питании, обсудите рацион с врачом или диетологом.',
    privacyTitle: 'О ваших данных',
    privacy:
      'Сейчас мы просим только email для листа ожидания. Как именно будут обрабатываться данные, мы опишем в Политике конфиденциальности до открытия записи.',
  },

  finalCta: {
    title: 'Пусть питание работает на вашу жизнь.',
    description:
      'Формируйте полезные повседневные привычки с более персональным подходом к планированию питания.',
    helper: 'Оставьте email, чтобы узнать, когда NutriOS станет доступен.',
  },

  waitlistForm: {
    label: 'Email',
    placeholder: 'name@example.com…',
    button: 'Записаться в лист ожидания',
    buttonSubmitting: 'Отправляем…',
    consent: 'Отправляя форму, вы соглашаетесь получить письмо о запуске NutriOS.',
    privacyLink: 'Политика конфиденциальности',
    privacyPending: 'Политика конфиденциальности будет опубликована до открытия записи.',
    notOpenBadge: 'Запись скоро откроется',
    errors: {
      empty: 'Введите email, чтобы записаться.',
      invalid: 'Проверьте email: он должен выглядеть как name@example.com.',
    },
    status: {
      submitting: 'Отправляем ваш email…',
      success: 'Готово, вы в листе ожидания. Письмо придёт, когда NutriOS станет доступен.',
      error:
        'Не получилось отправить заявку. Проверьте соединение и попробуйте ещё раз. Ваш email сохранён в поле.',
      unavailable:
        'Запись в лист ожидания ещё не открыта: сервис подключается. Ваш email никуда не отправлен. Загляните чуть позже.',
    },
    retry: 'Попробовать снова',
  },

  footer: {
    description:
      'Персональная ОС для питания: планирование, привычки и просвещение о еде в одном месте.',
    navTitle: 'Продукт',
    legalTitle: 'Документы',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    contact: 'Связаться с нами',
    pending: 'скоро',
    disclaimer: 'NutriOS не медицинский сервис.',
    /** Одна строка кредитов фотографий-заглушек (Wikimedia Commons). Заменить при съёмке своих фото. */
    photoCredits:
      'Фото: Ella Olsson (CC BY 2.0), Leonie Wise и Markus Spiske (CC0), через Wikimedia Commons.',
    copyright: `© ${new Date().getFullYear()} NutriOS. Все права защищены.`,
  },
} as const
