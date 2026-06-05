import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ textAlign: "center", mt: 4, p: 2, background: "#aedcff" }}
    >
      <Typography variant="body2" color="text.secondary">
        Автор - Федосейкин Н.Д Б9123-09.03.04
        <br />
        Все материалы взяты из открытых источников. Права на заимствованные
        материалы принадлежат их владельцам.
      </Typography>
    </Box>
  );
}
