import React from "react";
import { Checkbox, FormControlLabel, Grid } from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import MuiDialog from "../../../components/form/MuiDialog";
import { HandleTableFilter } from "../config/PatientSlice";

const PatientFilterTable = ({ open, close }) => {
  const dispatch = useDispatch();
  const { patientFiltersList } = useSelector((state) => state.PatientSlice);
  //   console.log(patientFiltersList);

  return (
    <MuiDialog open={open} close={close} title={t("table_filter")} size="md">
      <Grid container spacing={2}>
        {patientFiltersList?.map(
          (item) =>
            item.title !== "action" && (
              <Grid item xs={6} md={3} key={item.id}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      checked={item.status}
                      onChange={(e) =>
                        dispatch(
                          HandleTableFilter({
                            check: "popup",
                            newValue: e.target.checked,
                            id: item.id,
                          })
                        )
                      }
                    />
                  }
                  label={item.title}
                />
              </Grid>
            )
        )}
      </Grid>
    </MuiDialog>
  );
};

export default PatientFilterTable;
