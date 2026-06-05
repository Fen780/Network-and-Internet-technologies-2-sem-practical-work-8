import Container from "@mui/material/Container";
import Navbar from "../../components/Navbar";
import Box from "@mui/material/Box";
import ImageGallery from "./components/ImageGallery";
import MainContent from "./components/MainContent";
import Footer from "../../components/Footer";

export default function Main() {
  return (
    <>
      <Navbar active="1" />
      <Container maxWidth="xl" sx={{ mt: 2 }}>
        <Box
          sx={{
            width: "90%",
            mx: "auto",
            mt: 2,
          }}
        >
          <ImageGallery />
          <MainContent />
        </Box>
      </Container>
      <Footer />
    </>
  );
}
