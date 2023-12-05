import { Avatar } from "@mui/material";
import { t } from "i18next";
import React from "react";
import MuiDialog from "../../../components/form/MuiDialog";

const PreAuthView = ({ open, close, imgsrc }) => {
  return (
    <>
      <MuiDialog
        open={open}
        close={close}
        title={t("Preauth Preview:")}
        size="xs"
      >
        <Avatar src={imgsrc} alt="preauthimgsrc" sx={preAuthStyle} />
      </MuiDialog>
    </>
  );
};

export default PreAuthView;

const preAuthStyle = {
  borderRadius: "0",
  margin: "auto",
  width: "150px",
  height: "150px",
};
