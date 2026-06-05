import { Box, Container, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import type { tGroup } from "../groupdata";
import * as React from "react";
import SettingChart from "./SettingChart";
import { LineChart } from "@mui/x-charts/LineChart";

type GroupProps = {
  data: tGroup;
};

function GroupChart({ data }: GroupProps) {
  const [isBar, setIsBar] = React.useState(true);

  const [series, setSeries] = React.useState({
    "Максимальная продолжительность": true,
    "Минимальная продолжительность": false,
    "Количество фильмов": false,
  });

  let seriesY = Object.entries(series)
    .filter((item) => item[1] == true)
    .map((item) => {
      return { dataKey: item[0], label: item[0] };
    });

  if (seriesY.length === 1) {
    seriesY = seriesY.map((item) => ({ ...item, barLabel: "value" }));
  }

  const chartSetting = {
    yAxis: [
      {
        label: "Значение",
        // labelStyle: {
        //   transform: "translate(-10px, 0)",
        // },
      },
    ],
    height: 400,
  };

  const checked = seriesY.length > 0;

  return (
    <Container maxWidth="lg">
      {checked ? (
        isBar ? (
          <BarChart
            dataset={data}
            xAxis={[{ scaleType: "band", dataKey: "Группа" }]}
            series={seriesY}
            slotProps={{
              legend: {
                position: { vertical: "bottom", horizontal: "center" },
              },
            }}
            {...chartSetting}
          />
        ) : (
          <LineChart
            dataset={data}
            xAxis={[{ scaleType: "band", dataKey: "Группа" }]}
            series={seriesY}
            slotProps={{
              legend: {
                position: { vertical: "bottom", horizontal: "center" },
              },
            }}
            {...chartSetting}
          />
        )
      ) : (
        <Box
          sx={{
            height: 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "lightgray",
          }}
        >
          <Typography variant="h2" sx={{ color: "red" }}>
            Выберите значение
          </Typography>
        </Box>
      )}

      <SettingChart
        series={series}
        setSeries={setSeries}
        isBar={isBar}
        setIsBar={setIsBar}
      />
    </Container>
  );
}

export default GroupChart;
