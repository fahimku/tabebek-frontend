import { Collapse, Grid, MenuItem, TableCell, TableRow } from "@mui/material";
import React from "react";
import MuiSelect from "../../../../../../components/form/MuiSelect";
import { useForm } from "react-hook-form";
import { t } from "i18next";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../../../../components/ui/MuiTable";
import NoData from "../../../../../../components/ui/NoData";
import MuiDatePicker from "../../../../../../components/form/MuiDatePicker";

const AddUpdateImmunization = ({ open }) => {
  const { control } = useForm({
    defaultValues: {},
  });

  return (
    <>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Grid container spacing={2} marginTop={0} marginBottom>
          <Grid item xs={12} md={3} xl={2}>
            <MuiSelect
              name="allergy type"
              label={t("immunizations")}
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
              {immunizationsList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <MuiDatePicker
              name="given date"
              label={t("given date")}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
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
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t("allergies")} />
            )}
          </Grid>
        </Grid>
      </Collapse>
    </>
  );
};

export default AddUpdateImmunization;

const tableHead = ["SN", "immunizations", "given date"];

const immunizationsList = ["BCG", "MEn. s", "Allergen", "skin Allergy"];
