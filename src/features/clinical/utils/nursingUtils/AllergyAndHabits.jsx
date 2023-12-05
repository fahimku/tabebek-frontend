import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../services/shared/sharedStyle";
import Habits from "../../blocks/allergyBlock/Habits";
import NonDrugAllergy from "../../blocks/allergyBlock/NonDrugAllergy";
import NursingNotes from "../../blocks/allergyBlock/NursingNotes";
import RxAllergy from "../../blocks/allergyBlock/RxAllergy";

const AllergyAndHabits = () => {
  return (
    <>
      <Grid container spacing={2} marginBottom={0} marginTop={0}>
        <Grid item xs={12}>
          <HeadTitle>{t("Allergy & Habits")}</HeadTitle>
        </Grid>
        <Grid item xs={12} md={6}>
          <RxAllergy />
        </Grid>
        <Grid item xs={12} md={6}>
          <NonDrugAllergy />
        </Grid>
        <Grid item xs={12} md={6}>
          <Habits />
        </Grid>
        <Grid item xs={12} md={6}>
          <NursingNotes />
        </Grid>
      </Grid>
    </>
  );
};

export default AllergyAndHabits;
