import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { quiz } from "../quizData";

interface ListsState {
  lists: string[][]; // хранит перемещаемые элементы каждого списка ответов
  results: { total: number; correct: number }[] | null; // Результаты проверки
}

const initialState: ListsState = {
  lists: quiz.map((q) => {
    if (q.type === "S") return [""];

    return q.tasks.map((item) => item.answer).sort(() => Math.random() - 0.5);
  }),
  results: null,
};

const listsSlice = createSlice({
  name: "lists",
  initialState,
  reducers: {
    // addList: (
    //   state,
    //   action: PayloadAction<{ index: number; items: string[] }>,
    // ) => {
    //   const { index, items } = action.payload;
    //   state.lists.splice(index, 0, items);
    // },
    setDraggedItems: (
      state,
      action: PayloadAction<{ index: number; items: string[] }>,
    ) => {
      const { index, items } = action.payload;
      if (index >= 0 && index < state.lists.length) {
        state.lists[index] = items; // обновляем конкретный список
      }
    },
    checkAnswers: (state) => {
      state.results = quiz.map((quizItem, qIndex) => {
        const userAnswers = state.lists[qIndex] || [];
        let correct = 0;

        if (quizItem.type === "S") {
          const userAnswer = userAnswers[0];
          const jsonAnswer = quizItem.tasks.find(
            (task) => task.question === userAnswer,
          )?.answer;

          if (jsonAnswer === "true") {
            correct = 1;
          }
          return { total: quizItem.tasks.length, correct: correct };
        }

        quizItem.tasks.forEach((task, tIndex) => {
          if (userAnswers[tIndex] === task.answer) {
            correct++;
          }
        });

        return {
          total: quizItem.tasks.length,
          correct: correct,
        };
      });
    },
    resetQuiz: (state) => {
      state.lists = quiz.map((q) => {
        return q.tasks
          .map((item) => item.answer)
          .sort(() => Math.random() - 0.5);
      });
      state.results = null;
    },
  },
});

// Экспортируем действия и редьюсер
//export const { addList, setDraggedItems } = listsSlice.actions;
export const { setDraggedItems, checkAnswers, resetQuiz } = listsSlice.actions;
export default listsSlice.reducer;
