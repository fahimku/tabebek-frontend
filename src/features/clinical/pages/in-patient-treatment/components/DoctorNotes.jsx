import { Grid } from "@mui/material";
import React from "react";
import { HeadTitle } from "../../../../../services/shared/sharedStyle";
import MuiDatePicker from "../../../../../components/form/MuiDatePicker";
import { useForm } from "react-hook-form";
import { t } from "i18next";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";
import MuiTextField from "../../../../../components/form/MuiTextField";

const DoctorNotes = () => {
  const { handleSubmit, control, setValue, watch } = useForm();
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <HeadTitle>{t("Doctor Notes")}</HeadTitle>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiDatePicker
            name="date"
            label={t("Date")}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Plan For Discharge" />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="title"
            label={t("Doctor Notes ")}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default DoctorNotes;
