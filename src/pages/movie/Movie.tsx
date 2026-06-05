import Separator from "./components/Separator";
import { Typography, Container, Grid, Box } from "@mui/material";
import movies from "../../data";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Building() {
  const params = useParams<{ id: string }>();
  const index = Number(params.id);
  const _movies = movies[index];

  return (
    <>
      <Navbar active="1" />

      <Container maxWidth="xl">
        <Box sx={{ mb: 4, mt: 1 }}>
          <Separator name={_movies.title} />
        </Box>

        <Typography
          variant="h4"
          align="center"
          sx={{
            color: "#929292",
            text: "medium",
            mb: 2,
          }}
        >
          {_movies.title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <Box
            component="img"
            src={_movies.img}
            alt={_movies.title}
            sx={{
              height: "300px",
            }}
          />
        </Box>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                textAlign: "justify",
              }}
            >
              {_movies.description[0]}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                textAlign: "justify",
              }}
            >
              {_movies.description[1]}
            </Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ paddingTop: 2 }}>
        <Footer />
      </Box>
    </>
  );
}
