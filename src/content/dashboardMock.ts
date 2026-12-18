import type { IconName } from '../components/ui/Icon'

/**
 * Вымышленные демо-данные для концепта интерфейса NutriOS.
 * Никаких медицинских метрик, калорийных норм, диагнозов или реальных пользователей.
 */

export interface MockMeal {
  id: string
  slot: string
  time: string
  title: string
  prep: string
  tags: string[]
  done?: boolean
}

export const dashboardMock = {
  user: { name: 'Алекс', initials: 'А' },
  greeting: 'Доброе утро, Алекс',
  date: 'Вторник, 14 апреля',

  sidebar: [
    { id: 'home', icon: 'home', label: 'Главная', active: true },
    { id: 'planner', icon: 'calendar', label: 'Планировщик' },
    { id: 'journal', icon: 'notebook', label: 'Дневник питания' },
    { id: 'grocery', icon: 'cart', label: 'Список покупок' },
    { id: 'assistant', icon: 'sparkles', label: 'AI-ассистент' },
    { id: 'profile', icon: 'user', label: 'Профиль' },
  ] satisfies Array<{ id: string; icon: IconName; label: string; active?: boolean }>,

  overview: {
    title: 'Обзор дня',
    stats: [
      { id: 'meals', label: 'Приёмов пищи в плане', value: '4', hint: '1 уже записан' },
      { id: 'prep', label: 'Время на готовку', value: '≈ 45 мин', hint: 'на весь день' },
      { id: 'grocery', label: 'В списке покупок', value: '9', hint: 'позиций на неделю' },
    ],
  },

  mealPlanTitle: 'План на сегодня',

  meals: [
    {
      id: 'breakfast',
      slot: 'Завтрак',
      time: '08:00',
      title: 'Овсянка с ягодами и миндалём',
      prep: '10 мин',
      tags: ['Быстро'],
      done: true,
    },
    {
      id: 'lunch',
      slot: 'Обед',
      time: '13:00',
      title: 'Боул с киноа, нутом и овощами',
      prep: '20 мин',
      tags: ['Можно заранее'],
    },
    {
      id: 'snack',
      slot: 'Перекус',
      time: '16:30',
      title: 'Йогурт с грушей и гранолой',
      prep: '5 мин',
      tags: ['Без готовки'],
    },
    {
      id: 'dinner',
      slot: 'Ужин',
      time: '19:30',
      title: 'Запечённый лосось с овощами',
      prep: '25 мин',
      tags: ['Средиземноморское'],
    },
  ] satisfies MockMeal[],

  journal: {
    title: 'Дневник',
    entries: [
      { id: 'j1', day: 'Вчера', text: 'Ужин дома: паста с овощами. Повторить.' },
      { id: 'j2', day: 'Пн', text: 'Обед с собой, удобно в офисный день.' },
    ],
  },

  insight: {
    title: 'Наблюдение ассистента',
    text: 'В будни вы чаще готовите ужин дома. Добавить в план пару быстрых рецептов на загруженные дни?',
    note: 'Общая подсказка, не медицинская рекомендация',
  },

  profile: {
    title: 'Профиль',
    rows: [
      { id: 'goal', label: 'Цель', value: 'Больше домашней еды' },
      { id: 'cuisine', label: 'Любимая кухня', value: 'Средиземноморская' },
      { id: 'avoid', label: 'Не люблю', value: 'Грибы' },
      { id: 'time', label: 'На готовку', value: 'до 30 мин в будни' },
    ],
  },

  labels: {
    done: 'Записано',
    prefsTitle: 'Мои предпочтения',
    grocery: '9 позиций в списке покупок',
    url: 'app.nutrios · концепт',
    heroFigure: 'план питания на день с вымышленными данными',
    progress: (done: number, total: number) => `${done} из ${total} записан`,
  },

  heroChips: ['Средиземноморская кухня', 'Готовка до 30 мин', 'Без грибов'],

  /** Фрагменты интерфейса для карточек «Возможности» */
  features: {
    week: {
      days: [
        { id: 'mon', label: 'Пн', meals: 3 },
        { id: 'tue', label: 'Вт', meals: 4, today: true },
        { id: 'wed', label: 'Ср', meals: 3 },
        { id: 'thu', label: 'Чт', meals: 2 },
        { id: 'fri', label: 'Пт', meals: 3 },
        { id: 'sat', label: 'Сб', meals: 2 },
        { id: 'sun', label: 'Вс', meals: 2 },
      ],
      rows: [
        { id: 'lunch', slot: 'Обед', title: 'Боул с киноа и нутом', prep: '20 мин' },
        { id: 'dinner', slot: 'Ужин', title: 'Лосось с овощами', prep: '25 мин' },
      ],
    },
    profileChips: [
      { id: 'cuisine', label: 'Средиземноморская', on: true },
      { id: 'time', label: 'До 30 мин', on: true },
      { id: 'mushrooms', label: 'Без грибов', on: true },
      { id: 'veg', label: 'Больше овощей', on: false },
    ],
    assistant: {
      question: 'Чем заменить киноа в боуле?',
      answer: 'Подойдут булгур или бурый рис: похожая текстура и 15–20 минут на плите.',
    },
    grocery: [
      { id: 'chickpeas', label: 'Нут', qty: '2 банки', done: true },
      { id: 'quinoa', label: 'Киноа', qty: '300 г', done: true },
      { id: 'salmon', label: 'Лосось', qty: '2 филе', done: false },
      { id: 'spinach', label: 'Шпинат', qty: '1 пучок', done: false },
    ],
    recipes: {
      query: 'быстрый ужин',
      results: [
        { id: 'pasta', title: 'Паста с овощами', prep: '20 мин' },
        { id: 'omelette', title: 'Омлет со шпинатом', prep: '10 мин' },
      ],
    },
    journal: [
      { id: 'j1', day: 'Вчера', text: 'Ужин дома: паста с овощами', mark: 'Повторить' },
      { id: 'j2', day: 'Пн', text: 'Обед с собой в офис', mark: 'Удобно' },
    ],
  },

  /** Экраны для секции «Как это работает» */
  steps: {
    goals: {
      question: 'Чего вы хотите от питания?',
      options: [
        { id: 'home', label: 'Больше домашней еды', on: true },
        { id: 'decisions', label: 'Меньше решений каждый день', on: true },
        { id: 'variety', label: 'Разнообразнее рацион', on: false },
        { id: 'shopping', label: 'Проще покупки', on: false },
      ],
      progress: 'Вопрос 1 из 5',
    },
    profileTitle: 'Ваш профиль',
    planTitle: 'План на сегодня',
    adapt: {
      title: 'Как вам ужин?',
      meal: 'Запечённый лосось с овощами',
      answers: ['Повторить', 'Заменить'],
      note: 'Учтём в плане на следующую неделю',
    },
  },
}
