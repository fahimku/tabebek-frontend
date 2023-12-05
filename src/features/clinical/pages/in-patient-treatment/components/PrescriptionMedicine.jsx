import { Grid, MenuItem, TableCell, TableRow } from "@mui/material";
import React from "react";
import { useForm } from "react-hook-form";
import MuiSelect from "../../../../../components/form/MuiSelect";
import MuiTable from "../../../../../components/ui/MuiTable";
import NoData from "../../../../../components/ui/NoData";
import MuiTextField from "../../../../../components/form/MuiTextField";
import { t } from "i18next";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiAutoComplete from "../../../../../components/form/MuiAutoComplete";

const PrescriptionMedicine = () => {
  const { control } = useForm({
    defaultValues: {},
  });
  return (
    <>
      <Grid container spacing={2} marginTop={0} marginBottom>
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="allergy type"
            label={t("Store")}
            //   inputValue={vital_sign?.blood_group}
            //   changehandler={(newValue) =>
            //     dispatch(
            //       handleVitalSigns({
            //         newValue,
            //         type: "bloodGroup",
            //       })
            //     )
            //   }
            required={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {[]?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="presenting_complaint"
            label={t("Medicine")}
            disableClearable={true}
            list={[]}
            getOptionLabel={(option) => option}
            // changehandler={(newValue) => handleDoctor(newValue)}
            // control={control}
            // rules={{
            //   required: false,
            // }}
          />
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiTextField name="systolic_b_p" label={t("Dosage")} />
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiSelect
            name="reason"
            label={t("Dosage unit")}
            //   inputValue={vital_sign?.blood_group}
            //   changehandler={(newValue) =>
            //     dispatch(
            //       handleVitalSigns({
            //         newValue,
            //         type: "bloodGroup",
            //       })
            //     )
            //   }
            required={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {[]?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="presenting_complaint"
            label={t("Frequency")}
            disableClearable={true}
            list={frequencyList}
            getOptionLabel={(option) => option}
            // changehandler={(newValue) => handleDoctor(newValue)}
            // control={control}
            // rules={{
            //   required: false,
            // }}
          />
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiTextField
            type="number"
            name="systolic_b_p"
            label={t("No. of Days")}
          />
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiSelect
            name="reason"
            label={t("type")}
            //   inputValue={vital_sign?.blood_group}
            //   changehandler={(newValue) =>
            //     dispatch(
            //       handleVitalSigns({
            //         newValue,
            //         type: "bloodGroup",
            //       })
            //     )
            //   }
            required={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {DWMTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiSelect
            name="reason"
            label={t("Food Relation")}
            //   inputValue={vital_sign?.blood_group}
            //   changehandler={(newValue) =>
            //     dispatch(
            //       handleVitalSigns({
            //         newValue,
            //         type: "bloodGroup",
            //       })
            //     )
            //   }
            required={true}
            control={control}
            rules={{
              required: false,
            }}
          >
            {foodRelationList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3} xl={2}>
          <MuiAutoComplete
            name="presenting_complaint"
            label={t("Route")}
            disableClearable={true}
            list={routeList}
            getOptionLabel={(option) => option}
            // changehandler={(newValue) => handleDoctor(newValue)}
            // control={control}
            // rules={{
            //   required: false,
            // }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            type="number"
            name="systolic_b_p"
            label={t("Instruction")}
            rows={3}
            multiline={true}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text="Add" />
        </Grid>
        <Grid item xs={12}>
          {[1, 2, 3]?.length !== 0 ? (
            <MuiTable headlist={tableHead}>
              {[1, 2, 3]?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t("prescription medicine")} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default PrescriptionMedicine;

const tableHead = [
  "SN",
  "Medicine",
  "Dosage",
  "Frequency",
  "Duration",
  "Route",
  "Total Qty",
  "Intervention",
];

const frequencyList = [
  "morning",
  "evening",
  "afternoon",
  "PRN",
  "stat",
  "once a Day",
  "times a day",
  "urgent",
  "3 times a day",
  "4times a day",
  "bed time",
];

const DWMTypeList = ["Day", "Week", "Month", "Year"];

const foodRelationList = [
  "Before Dinner",
  "After Dinner",
  "Before Lunch",
  "After Lunch",
  "Before Breakfast",
  "After Breakfase",
  "After Food",
  "Before Food",
  "With Food",
];

const routeList = [
  "Oral",
  "Ophthalmic",
  "Topical",
  "Auricular (otic)",
  "Nasal",
  "Intramuscular",
  "Repiratory (inhalation)",
  "Transdermal",
];
