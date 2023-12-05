import { Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import React from "react";
import { financeIcon } from "../../../constants/icons";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { UserData } from "../raw-data/Data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },

  // Modify the axis by adding scales
  scales: {
    // to remove the labels
    x: {
      ticks: {
        display: false,
      },
      border: {
        display: false,
      },

      // to remove the x-axis grid
      grid: {
        drawBorder: false,
        display: false,
      },
    },
    // to remove the y-axis labels
    y: {
      ticks: {
        display: false,
        beginAtZero: true,
      },
      border: {
        display: false,
      },
      // to remove the y-axis grid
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
      label: "",
      data: UserData.map((data) => data.userGain),
      backgroundColor: "rgba(255, 255, 255, 0.64)",
      borderColor: "#fff",
      borderWidth: 0,
      borderRadius: 4,
      width: 2,
      inflateAmount: -5,
    },
  ],
};

const ChartCard = () => {
  return (
    <>
      <Box
        sx={{
          // height: "348px",
          // maxHeight: "348px",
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
        <Bar options={options} data={data} />
      </Box>
    </>
  );
};

export default ChartCard;
