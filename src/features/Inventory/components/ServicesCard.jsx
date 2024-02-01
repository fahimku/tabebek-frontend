import { Avatar, Typography } from "@mui/material";
import React, { useState } from "react";
import { ServicesCardImage, ServicesCardWrapper } from "../styles";

const ServicesCard = ({ srimg, text }) => {
  return (
    <ServicesCardWrapper>
      <ServicesCardImage src={srimg} variant="square" />
      <Typography fontSize="1.4rem">{text}</Typography>
    </ServicesCardWrapper>
  );
};

export default ServicesCard;
