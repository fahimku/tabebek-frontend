import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import MuiDialog from "../../../components/form/MuiDialog";
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn";

const DoubleCheckModal = ({ children, open, close }) => {
  return (
    <>
      <MuiDialog
        open={open}
        title={t("Please Make sure Below Information is correct?")}
        size="xs"
      >
        <Grid container>
          {children}
          <Grid
            item
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <MuiSubmitBtn
              text="okay"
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

export default DoubleCheckModal;
