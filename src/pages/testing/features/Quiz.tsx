import { Box, Button, Container, Typography } from "@mui/material";
import { quiz } from "../quizData";
import Matching from "./Matching";
import type { RootState } from "../../../store";
import { useDispatch, useSelector } from "react-redux";
import { checkAnswers, resetQuiz } from "./quizSlice";
import SingleChoice from "./SingleChoice";
import Ordering from "./Ordering";

function Quiz() {
  const dispatch = useDispatch();
  const results = useSelector((state: RootState) => state.lists.results);
  return (
    <Container maxWidth="md">
      {quiz.map((item, index) => (
        <Box key={item.id} component="section" sx={{ m: 2, p: 2 }}>
          <Typography variant="h5" gutterBottom>
            {index + 1}. {item.title}
          </Typography>
          {/* Здесь будет вызов компонента с заданием на сопоставление */}
          {/* <Matching index={index} tasks={item.tasks} /> */}
          {item.type === "M" && <Matching index={index} tasks={item.tasks} />}
          {item.type === "O" && <Ordering index={index} />}
          {item.type === "S" && (
            <SingleChoice index={index} tasks={item.tasks} />
          )}
        </Box>
      ))}
      <Box sx={{ display: "flex", justifyContent: "space-around" }}>
        <Button variant="contained" onClick={() => dispatch(checkAnswers())}>
          Проверить
        </Button>
        <Button variant="contained" onClick={() => dispatch(resetQuiz())}>
          Начать снова
        </Button>
      </Box>

      {results && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mt: 1,
          }}
        >
          <Typography variant="h5" sx={{ mb: 1 }}>
            Результаты теста
          </Typography>

          {results.map((res, index) => {
            const isAllCorrect = res.correct === res.total;
            const result = isAllCorrect
              ? "Все ответы верные."
              : `Верных ответов: ${res.correct}.`;

            return (
              <Typography>
                Задание {index + 1}. {result}
              </Typography>
            );
          })}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;
