import { DataGrid } from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import Container from "@mui/material/Container";
import type { tGroup } from "../groupdata";

type GroupProps = {
  data: tGroup;
};

function GroupGrid({ data }: GroupProps) {
  const rows = data;
  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "Группа", headerName: "Группа", flex: 0.5 },
    {
      field: "Максимальная продолжительность",
      headerName: "Максимальная продолжительность",
      flex: 0.5,
    },
    {
      field: "Минимальная продолжительность",
      headerName: "Минимальная продолжительность",
      flex: 0.5,
    },
    {
      field: "Количество фильмов",
      headerName: "Количество фильмов",
      flex: 0.5,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: "700px", mt: "20px" }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar={true}
        disableColumnMenu
        disableColumnFilter
        disableColumnSelector
        disableDensitySelector
      />
    </Container>
  );
}

export default GroupGrid;
