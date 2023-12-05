import React from "react";
import { Grid, List, ListItem } from "@mui/material";
import { t } from "i18next";
import MuiDialog from "../../../../../../../components/form/MuiDialog";
import MuiSubmitBtn from "../../../../../../../components/form/MuiSubmitBtn";
import { useSelector } from "react-redux";

const PatientFileCheckModal = ({ open, close }) => {
  const { appointmentData } = useSelector((state) => state.AppointmentSlice);
  return (
    <>
      <MuiDialog
        open={open}
        title={t("Please Complete Patient File first..!")}
        size="xs"
      >
        <Grid container>
          <Grid item xs={12}>
            <List
              sx={{
                "& .MuiListItem-root": {
                  paddingTop: "0",
                  paddingLeft: "0",
                  paddingRight: "0",
                  color: "red",
                  fontWeight: "bold",
                },
              }}
            >
              <ListItem>- Patient id/iqama</ListItem>
              <ListItem>- country name</ListItem>
              <ListItem>- Phone number</ListItem>
            </List>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <MuiSubmitBtn
              text="go to patient file"
              height="30px"
              width="10rem"
              onClick={() => {
                window.open(
                  `/patient/update/${appointmentData?.patient_id?.id}`,
                  "_blank"
                );
                close();
              }}
            />
            <MuiSubmitBtn
              text="cancel"
              height="30px"
              width=""
              onClick={() => close()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default PatientFileCheckModal;
