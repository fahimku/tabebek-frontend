import React from "react";
import { financeIcon } from "../../../constants/icons";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { UserData } from "../raw-data/Data";
import { Box, Typography } from "@mui/material";

ChartJS.register(ArcElement, Tooltip, Legend);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },

  scales: {
    x: {
      ticks: {
        display: false,
      },
      border: {
        display: false,
      },

      grid: {
        drawBorder: false,
        display: false,
      },
    },
    y: {
      ticks: {
        display: false,
        beginAtZero: true,
      },
      border: {
        display: false,
      },
      grid: {
        drawBorder: false,
        display: false,
      },
    },
  },
};

export const data = {
  labels: UserData.map((data) => data.year),
  datasets: [
    {
      label: "My First Dataset",
      data: [300, 50, 100, 300, 50, 100, 300, 50, 100],
      backgroundColor: [
        "rgb(255, 99, 132)",
        "rgb(54, 162, 235)",
        "rgb(255, 205, 86)",
      ],
      hoverOffset: 40,
      cutout: 85,
    },
  ],
};

const DoughnutChart = () => {
  return (
    <>
      <Box
        sx={{
          // maxHeight: "500px",
          borderRadius: "20px",
          position: "relative",
          backgroundColor: "#4169E1",
          padding: "24px",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.18)",
            borderRadius: "50%",
            width: "64px",
            height: "64px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            img: {
              width: "20px",
              height: "25px",
            },
          }}
        >
          <img src={financeIcon} />
        </Box>
        <Typography
          sx={{
            margin: ".8rem 0",
          }}
        >
          Total Revenue
        </Typography>
        <Typography
          sx={{
            fontSize: "1.8rem",
            fontWeight: "bold",
          }}
        >
          $4,509
        </Typography>
        <Doughnut options={options} data={data} />
      </Box>
    </>
  );
};

export default DoughnutChart;
