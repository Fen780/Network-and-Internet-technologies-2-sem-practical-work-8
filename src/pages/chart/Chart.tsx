import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import GroupGrid from "./components/GroupGrid";
import { countries, genres, years } from "./groupdata";
import * as React from "react";
import GroupChart from "./components/GroupChart";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

type tSelect = "Страна" | "Год" | "Жанр";

export default function Chart() {
  const [group, setGroup] = React.useState<tSelect>("Страна");
  const [groupData, setGroupData] = React.useState(countries);

  const handleChange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value as tSelect;
    setGroup(selectedValue);
    switch (selectedValue) {
      case "Страна":
        setGroupData(countries);
        break;
      case "Год":
        setGroupData(years);
        break;
      case "Жанр":
        setGroupData(genres);
        break;
    }
  };
  return (
    <>
      <Navbar active="3"></Navbar>
      <GroupChart data={groupData} />
      <Box sx={{ width: "200px", m: "auto" }}>
        <FormControl fullWidth>
          <InputLabel> Группировать по </InputLabel>
          <Select
            id="select-group"
            value={group}
            label="Группировать по"
            onChange={handleChange}
          >
            <MenuItem value="Страна"> Стране </MenuItem>
            <MenuItem value="Год"> Году </MenuItem>
            <MenuItem value="Жанр"> Жанру </MenuItem>
          </Select>
        </FormControl>
      </Box>
      <GroupGrid data={groupData} />
      <Footer />
    </>
  );
}
