import React from "react";
import { Box, Button, Typography } from "@material-ui/core";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DoneIcon from "@mui/icons-material/Done";

const PriceCard = () => {
  return (
    <Box
      sx={{
        boxShadow: "0 1px 10px rgb(0 0 0 / 10%)",
        padding: "25px",
        borderTop: " 6px solid red",
        borderRadius: "3px",
      }}
    >
      <Typography
        sx={{
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        Starter
      </Typography>
      <Typography
        sx={{
          fontSize: "18px",
          marginBottom: "10px",
        }}
      >
        Begin with the basics for your private practice.
      </Typography>
      <Typography
        sx={{
          fontSize: "16px",
          marginBottom: "10px",
          color: (t) => t.palette.gray.main,
        }}
      >
        STARTING AT
      </Typography>
      <Typography
        sx={{
          fontSize: "35px",
          fontWeight: "600",
          marginBottom: "10px",
        }}
      >
        $29/
        <span
          style={{
            fontSize: "30px",
            fontWeight: "normal",
          }}
        >
          mo
        </span>
      </Typography>
      <Button
        variant="outlined"
        fullWidth
        sx={{
          height: "2.5rem",
        }}
      >
        Start for ree
      </Button>
      <Typography
        sx={{
          fontSize: "16px",
          margin: "12px 0",
        }}
      >
        Starter features:
      </Typography>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item) => (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "3px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <InfoOutlinedIcon />
            <p
              style={{
                margin: "0 4px",
                fontSize: "12px",
              }}
            >
              Unlimited clients
            </p>
          </Box>
          <DoneIcon
            sx={{
              fill: "#56e756",
            }}
          />
        </Box>
      ))}
      <Button
        fullWidth
        sx={{
          height: "2.5rem",
          textTransform: "capitalize",
          fontSize: "18px",
          marginTop: "10px",
        }}
      >
        Select plan options
      </Button>
    </Box>
  );
};

export default PriceCard;
