import { FormControlLabel, Grid, Radio } from "@mui/material";
import React from "react";
import { HeadTitle } from "../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiRadioBtn from "../../../../../components/form/MuiRadioBtn";
import { useState } from "react";
import { useForm } from "react-hook-form";

const CurrentMedication = () => {
  const { handleSubmit, control, setValue, watch } = useForm();
  const [companyOption, setCompanyOption] = useState();

  return (
    <>
      <Grid container spacing={2} marginBottom={0} marginTop={0}>
        <Grid item xs={12}>
          <HeadTitle>{t("Current Medication")}</HeadTitle>
          <MuiRadioBtn
            name="Insurance"
            defaultSelected="Insurance"
            radioDir="row"
            option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Insurance"
              control={<Radio size="small" />}
              label={t("current Medication")}
            />
            <FormControlLabel
              value="TPA"
              control={<Radio size="small" />}
              label={t("Previous Medication")}
            />
          </MuiRadioBtn>
        </Grid>
      </Grid>
    </>
  );
};

export default CurrentMedication;
