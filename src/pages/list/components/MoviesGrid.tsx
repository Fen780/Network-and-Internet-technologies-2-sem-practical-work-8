import movies from "../table";
import { DataGrid } from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import Container from "@mui/material/Container";

function BuildingsGrid() {
  const rows = movies;
  const columns = [
    { field: "Название", headerName: "Название", flex: 0.5 },
    { field: "Жанр", flex: 0.5 },
    { field: "Страна", flex: 0.5 },
    { field: "Год", flex: 0.5 },
    { field: "Продолжительность", flex: 0.5 },
  ];
  return (
    <Container maxWidth="lg" sx={{ height: "700px", mt: "20px" }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar={true}
      />
    </Container>
  );
}

export default BuildingsGrid;
