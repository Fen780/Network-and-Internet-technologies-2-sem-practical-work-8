import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";

interface cardProps {
  title: string;
  text: string;
  imgSrc: string;
  borderColor: string;
  index: number;
}

export default function CenterBottomCard({
  title,
  text,
  imgSrc,
  borderColor,
  index,
}: cardProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        borderColor: borderColor,
        borderRadius: "20px",
        p: "15px",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: "bold", textAlign: "center", m: 0 }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ overflow: "hidden", mt: 1, textAlign: "justify" }}
      >
        {text}
      </Typography>
      <Box sx={{ textAlign: "center", mt: "10px", flexGrow: 1 }}>
        <Box
          component="img"
          src={imgSrc}
          alt={title}
          sx={{ width: "100%", borderRadius: "10px" }}
        />
      </Box>
      <Link to={`/movie/${index}`} style={{ textDecoration: "none" }}>
        <Typography
          sx={{
            color: "rgb(175, 79, 10)",
            textAlign: "right",
            display: "block",
            mt: 1,
          }}
        >
          Подробнее...
        </Typography>
      </Link>
    </Box>
  );
}
