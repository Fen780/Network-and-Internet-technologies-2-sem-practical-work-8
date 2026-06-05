import { Grid } from "@mui/material";
import SortableList from "./SortableList";

interface ComponentProps {
  index: number;
}

function Ordering({ index }: ComponentProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <SortableList index={index} />
      </Grid>
    </Grid>
  );
}

export default Ordering;
