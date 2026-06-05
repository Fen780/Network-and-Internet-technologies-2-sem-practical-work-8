import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store";
import { setDraggedItems } from "./quizSlice";
import type { tTasks } from "../quizData";

interface ComponentProps {
  index: number;
  tasks: tTasks;
}

function SingleChoice({ index, tasks }: ComponentProps) {
  const dispatch = useDispatch();

  const selectedAnswer = useSelector(
    (state: RootState) => state.lists.lists[index]?.[0] || "",
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setDraggedItems({ index, items: [event.target.value] }));
  };

  return (
    <FormControl component="fieldset">
      <RadioGroup value={selectedAnswer} onChange={handleChange}>
        {tasks.map((task) => (
          <FormControlLabel
            key={task.question}
            value={task.question}
            control={<Radio />}
            label={task.question}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default SingleChoice;
