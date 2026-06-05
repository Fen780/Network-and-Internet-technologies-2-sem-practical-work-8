export type tTasks = {
  question: string; /* вопрос задания*/
  answer: string; /* ответ задания*/
}[];

export type tQuizzes = {
  id: number;
  type:
    | "M"
    | "O"
    | "S"; /* М - сопоставление, O - сортировка, S - выбор одного */
  title: string;
  tasks: tTasks;
  options?: string[];
}[];

export const quiz: tQuizzes = [
  {
    id: 1,
    type: "M",
    title: "Сопоставьте фильм и страну, в котой он был снят.",
    tasks: [
      {
        question: "Кей-поп охотницы на демонов",
        answer: "Южная Корея",
      },
      {
        question: "Семья Шпиона: Код белый",
        answer: "Япония",
      },
      {
        question: "Кингман",
        answer: "США",
      },
      {
        question: "Леон",
        answer: "Франция",
      },
    ],
  },
  {
    id: 2,
    type: "M",
    title: "Сопоставьте фильм и его продолжительность.",
    tasks: [
      {
        question: "Побег из Шоушенка",
        answer: "142",
      },
      {
        question: "Король Лев",
        answer: "88",
      },
      {
        question: "Начало",
        answer: "148",
      },
    ],
  },
  {
    id: 3,
    type: "O",
    title:
      "Отсортируйте фильмы по году выпуска (от самых старых к самым новым).",
    tasks: [
      { question: "1972", answer: "Крестный отец" },
      { question: "1985", answer: "Назад в будущее" },
      { question: "1999", answer: "Бойцовский клуб" },
      { question: "2010", answer: "Начало" },
    ],
  },
  {
    id: 4,
    type: "O",
    title:
      "Отсортируйте мультфильмы по продолжительности (от коротких к длинным).",
    tasks: [
      { question: "79 мин", answer: "Меч в камне" },
      { question: "88 мин", answer: "Король Лев" },
      { question: "98 мин", answer: "ВАЛЛ-И" },
      { question: "111 мин", answer: "Рататуй" },
    ],
  },
  {
    id: 5,
    type: "S",
    title: "Какой фильм из списка был снят в Южной Корее?",
    tasks: [
      { question: "Паразиты", answer: "true" },
      { question: "Форд против Феррари", answer: "false" },
      { question: "Семья шпиона", answer: "false" },
      { question: "Леон", answer: "false" },
    ],
  },
  {
    id: 6,
    type: "S",
    title: "Какого жанра фильм 'Матрица'?",
    tasks: [
      { question: "Фантастика", answer: "true" },
      { question: "Аниме", answer: "false" },
      { question: "Хоррор", answer: "false" },
      { question: "мультфильм", answer: "false" },
    ],
  },
];
