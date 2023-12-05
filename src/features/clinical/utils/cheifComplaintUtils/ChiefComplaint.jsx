import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import AddCComplain from "../../blocks/chiefComplaintBlock/AddCComplain";
import BodySite from "../../blocks/chiefComplaintBlock/BodySite";
import Diagonisiscode from "./Diagonisiscode";

const ChiefComplaint = () => {
  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12}>
          <BodySite />
        </Grid>
        <Grid item xs={12} md={6}>
          <AddCComplain />
        </Grid>
        <Grid item xs={12} md={6}>
          <Diagonisiscode />
        </Grid>
      </Grid>
    </>
  );
};

export default ChiefComplaint;
