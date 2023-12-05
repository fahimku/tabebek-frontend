import { Grid } from "@mui/material";
import React from "react";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";

const NurseActivityReport = () => {
  return (
    <>
      <Grid container spacing={1} marginTop={0} marginBottom>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Vital Sign" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Allergies" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Immunization" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Present Complaint" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Diagnosis" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Investigation/Prodedure" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Prescription Medicine" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Doctor Notes" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Nurse Note" />
        </Grid>
      </Grid>
    </>
  );
};

export default NurseActivityReport;
