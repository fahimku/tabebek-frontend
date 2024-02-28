import { Grid, MenuItem } from "@mui/material";
import { t } from "i18next";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import MuiSelect from "../../../../components/form/MuiSelect";
import MuiTextField from "../../../../components/form/MuiTextField";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../services/shared/sharedStyle";
import { handleVitalSigns } from "../../config/ClinicalSlice";

const VitalSign = () => {
  const dispatch = useDispatch();
  const { vital_sign } = useSelector((state) => state.ClinicalSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      temperature: null,
      height: "",
      weight: "",
      bmi: "",
      bmi_status: "",
      bp_systollc: "",
      bp_diastolic: "",
      pulse: "",
      sugar_level: null,
      head_circumference: "",
      o_two_saturation: "",
      respiration: "",
      waist_size: "",
      blood_group: "",
      emi_status: "",
    },
  });

  const calculateBmi = (height, weight) => {
    var heightInCM = height * 30.48;
    var bmi;

    bmi = (weight / ((heightInCM * heightInCM) / 10000)).toFixed(2);

    dispatch(
      handleVitalSigns({
        newValue: bmi,
        type: "bmi",
      })
    );
    // console.log({ bmi, weight, heightInCM });

    if (bmi < 18.5) {
      dispatch(
        handleVitalSigns({
          newValue: "Underweight 😒",
          type: "bmiStatus",
        })
      );
    }

    //If BMI is >=18.5 and <=24.9
    else if (bmi >= 18.5 && bmi <= 24.9) {
      dispatch(
        handleVitalSigns({
          newValue: "Normal Weight 😍",
          type: "bmiStatus",
        })
      );
    }

    //If BMI is >= 25 and <= 29.9
    else if (bmi >= 25 && bmi <= 29.9) {
      dispatch(
        handleVitalSigns({
          newValue: "Overweight 😮",
          type: "bmiStatus",
        })
      );
    }

    //If BMI is <= 30
    else {
      dispatch(
        handleVitalSigns({
          newValue: "Obese 😱",
          type: "bmiStatus",
        })
      );
    }
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={0} marginTop={0}>
        <Grid item xs={12}>
            <HeadTitle>{t("vital sign")}</HeadTitle>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="temperature"
            label={t("temperature")}
            type="number"
            required={false}
            inputValue={vital_sign?.temperature}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "temp",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            <span
              style={{
                position: "absolute",
                fontSize: "6px",
                top: "0",
                right: "1.3rem",
              }}
            >
              o
            </span>
            F
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="height"
            label={t("height")}
            type="number"
            required={false}
            inputValue={vital_sign?.height}
            changehandler={(newValue) => {
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "height",
                })
              );
              calculateBmi(newValue, vital_sign.weight);
            }}
            control={control}
            rules={{
              required: false,
            }}
          >
            feet
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="weight"
            label={t("weight")}
            type="number"
            required={false}
            inputValue={vital_sign?.weight}
            changehandler={(newValue) => {
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "weight",
                })
              );
              calculateBmi(vital_sign.height, newValue);
            }}
            control={control}
            rules={{
              required: false,
            }}
          >
            kg
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="bmi"
            label={t("bmi")}
            readOnly={true}
            required={false}
            inputValue={vital_sign?.bmi}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "bmi",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="bmi_status"
            label={t("bmi(status)")}
            readOnly={true}
            required={false}
            inputValue={vital_sign?.bmi_status}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "bmiStatus",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="bp_systollc"
            label={t("bp systollc")}
            required={false}
            inputValue={vital_sign?.bp_systollc}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "bpSys",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            mmHg
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="bp_diastolic"
            label={t("bp diastolic")}
            required={false}
            inputValue={vital_sign?.bp_diastolic}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "bpDia",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            mmHg
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="pulse"
            label={t("pulse")}
            required={false}
            inputValue={vital_sign?.pulse}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "pluse",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            bpm
            {/* beats each minute */}
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="sugar_level"
            label={t("sugar level")}
            required={false}
            inputValue={vital_sign?.sugar_level}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "sugarLevel",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            mg/dL
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="head_circumference"
            label={t("head circumference")}
            required={false}
            inputValue={vital_sign?.head_circumference}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "headCirc",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            cm
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="o_two_saturation"
            label={t("O2 saturation")}
            required={false}
            inputValue={vital_sign?.o_two_saturation}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "o2Sat",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            %
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="respiration"
            label={t("respiration")}
            required={false}
            inputValue={vital_sign?.respiration}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "resp",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            cpm
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="waist_size"
            label={t("waist size")}
            type="number"
            required={false}
            inputValue={vital_sign?.waist_size}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "waist",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            inch
          </MuiTextField>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiSelect
            name="blood_group"
            label={t("blood_group")}
            inputValue={vital_sign?.blood_group}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "bloodGroup",
                })
              )
            }
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          >
            {bloodGroupList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={6} sm={3} md={2} xl={1}>
          <MuiTextField
            name="emi_status"
            label={t("Emi Status")}
            type="number"
            required={false}
            inputValue={vital_sign?.emi_status}
            changehandler={(newValue) =>
              dispatch(
                handleVitalSigns({
                  newValue,
                  type: "emiStatus",
                })
              )
            }
            control={control}
            rules={{
              required: false,
            }}
          >
            m
          </MuiTextField>
        </Grid>
      </Grid>
    </>
  );
};

export default VitalSign;

const bloodGroupList = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
// If your BMI is less than 18.5, it falls within the underweight range.
// If your BMI is 18.5 to 24.9, it falls within the Healthy Weight range.
// If your BMI is 25.0 to 29.9, it falls within the overweight range
