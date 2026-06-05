import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

interface cardProps {
  title: string;
  text: string;
  imgSrc: string;
  height: string;
  isReversed?: boolean;
  index: number;
}

export default function SideCard({
  title,
  text,
  imgSrc,
  height,
  isReversed = false,
  index,
}: cardProps) {
  return (
    <Box
      sx={{
        display: "flex",
        height: { xs: "auto", md: height },
        flexDirection: {
          xs: "column",
          md: isReversed ? "row-reverse" : "row",
        },
        mb: "5px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: { xs: "100%", md: "75%" },
          p: "10px",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            mb: "5px",
            fontSize: "12pt",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            mb: "5px",
            fontSize: "12pt",
            overflow: "hidden",
            flexGrow: 1,
            textAlign: "justify",
          }}
        >
          {text}
        </Typography>
        <Box>
          <Link to={`/movie/${index}`} style={{ textDecoration: "none" }}>
            <Button fullWidth variant="contained" size="small">
              Подробнее
            </Button>
          </Link>
        </Box>
      </Box>

      <Box
        component="img"
        src={imgSrc}
        alt="Постер"
        sx={{
          width: { xs: "100%", md: "25%" },
          maxHeight: { xs: "200px", md: "100%" },
          objectFit: "cover",
          order: { xs: -1, md: 0 },
          mb: { xs: "10px", md: 0 },
        }}
      />
    </Box>
  );
}
