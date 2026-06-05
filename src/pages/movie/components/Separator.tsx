import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Link } from "react-router-dom";
import { styled } from "@mui/material/styles";

const StyledLink = styled(Link)({
  color: "#1976d2",
  textDecoration: "none",
  fontSize: "0.75rem",
  fontWeight: "bold",
});

interface SeparatorProps {
  name: string;
}

export default function Separator({ name }: SeparatorProps) {
  return (
    <Breadcrumbs
      separator={
        <NavigateNextIcon sx={{ fontSize: "0.9rem", color: "gray" }} />
      }
      aria-label="breadcrumb"
    >
      <StyledLink to="/">ГЛАВНАЯ</StyledLink>

      <Typography
        sx={{
          color: "gray",
          fontSize: "0.75rem",
          fontWeight: "400",
        }}
      >
        {name}
      </Typography>
    </Breadcrumbs>
  );
}
