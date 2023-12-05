import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import { HeadTitle } from "../../../../services/shared/sharedStyle";
import BirthHistory from "../../blocks/medicalHistoryBlock/BirthHistory";
import PastDentalHistory from "../../blocks/medicalHistoryBlock/PastDentalHistory";
import PastMedHistory from "../../blocks/medicalHistoryBlock/PastMedHistory";
import PastSurgicalHistory from "../../blocks/medicalHistoryBlock/PastSurgicalHistory";
import VaccinationHistory from "../../blocks/medicalHistoryBlock/VaccinationHistory";

const MedicalHistory = () => {
  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12}>
          <HeadTitle>{t("Medical History")}</HeadTitle>
        </Grid>
        <Grid item xs={12} md={6}>
          <PastMedHistory />
        </Grid>
        <Grid item xs={12} md={6}>
          <PastSurgicalHistory />
        </Grid>
        <Grid item xs={12} md={6}>
          <BirthHistory />
        </Grid>
        <Grid item xs={12} md={6}>
          <VaccinationHistory />
        </Grid>
        <Grid item xs={12} md={6}>
          <PastDentalHistory />
        </Grid>
      </Grid>
    </>
  );
};

export default MedicalHistory;
