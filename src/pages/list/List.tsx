import Box from "@mui/material/Box";
import BuildingsGrid from "./components/MoviesGrid";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function List() {
  return (
    <div>
      <Navbar active="2" />
      <BuildingsGrid />
      <Box sx={{ paddingTop: 2 }}>
        <Footer />
      </Box>
    </div>
  );
}

export default List;
