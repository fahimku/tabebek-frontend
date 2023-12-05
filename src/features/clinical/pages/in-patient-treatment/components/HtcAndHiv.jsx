import {
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  Typography,
} from "@mui/material";
import React from "react";
import { HeadTitle } from "../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiRadioBtn from "../../../../../components/form/MuiRadioBtn";
import { useForm } from "react-hook-form";
import MuiTextField from "../../../../../components/form/MuiTextField";
import MuiSelect from "../../../../../components/form/MuiSelect";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";

const HtcAndHiv = () => {
  const { handleSubmit, control, setValue, watch } = useForm();

  return (
    <>
      <Grid container spacing={2} sx={hivWrapper}>
        <Grid item xs={12}>
          <HeadTitle>{t("HIV Testing and Counselling (HTC)")}</HeadTitle>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Pre-Test Information</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Tested for HIV</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Tested HIV Positive</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Previously Tested Positive</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Actual Positive</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Linked into HIV Care</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="bill_type"
            label={t("Type of Patient")}
            control={control}
            rules={{
              required: false,
            }}
          >
            {[].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={9}>
          <MuiTextField
            name="title"
            label={t("comment")}
            rows={3}
            multiline={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t("HIV Post-Exposure Prophylaxis Form")}</HeadTitle>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography>Risk Level</Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Very Low"
              control={<Radio size="small" />}
              label={t("Very Low")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("Low")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("High")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12} md={1}>
          <Typography>Rape</Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiRadioBtn
            name="preTest"
            defaultSelected="preTest"
            radioDir="row"
            // option={setCompanyOption}
            control={control}
            rules={{
              required: false,
            }}
          >
            <FormControlLabel
              value="Yes"
              control={<Radio size="small" />}
              label={t("Yes")}
            />
            <FormControlLabel
              value="No"
              control={<Radio size="small" />}
              label={t("No")}
            />
          </MuiRadioBtn>
        </Grid>
        <Grid item xs={12}>
          <Typography>
            Outcome - HIV Status After Giving Prophylaxis and Testing
          </Typography>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Very Low (Negative)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Very Low (Positive)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Low (Negative)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Low (Positive)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="High (Negative)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="High (Positive)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Rape (Negative)" />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox label="Rape (Positive)" />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="title"
            label={t("in Follow-up")}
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

export default HtcAndHiv;
const hivWrapper = {
  "& .MuiGrid-item": {
    display: "flex",
    alignItems: "center",
  },
};
