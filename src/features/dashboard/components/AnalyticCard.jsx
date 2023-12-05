import { Avatar, Box, Typography } from "@material-ui/core";
import React from "react";
import { logoname } from "../../../constants/images";

const AnalyticCard = ({ children }) => {
  return (
    <Box sx={wrapper}>
      <Avatar
        src={logoname}
        sx={{
          margin: "auto",
        }}
      />
      <Typography sx={cardNumber}>21.2k</Typography>
      <Typography sx={cardText}>Total Patients</Typography>
      {children}
    </Box>
  );
};

export default AnalyticCard;

const wrapper = {
  textAlign: "center",
  background: "#fff",
  padding: "30px",
  //   width: "14rem",
  margin: "10px",
  height: "16rem",
  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  borderRadius: "5px",
};

const cardNumber = {
  fontSize: "3rem",
  fontWeight: "bold",
};
const cardText = {
  color: "lightGray",
};
