import { Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import { t } from "i18next";
import React from "react";
import { Link } from "react-router-dom";
import { MedicalApprovalwrapper } from "../../styles";

const VisitHistory = () => {
  var arr = [1, 2, 3, 4];
  return (
    <MedicalApprovalwrapper>
      <Box className="titleWrapper">
        <Typography className="title">{t("Visit History")}</Typography>
        <Link to="#">{t("view details")}</Link>
      </Box>
      <Box
        className="ourterWrapper"
        sx={{
          height: "19rem",
        }}
      >
        <Box className="listWrapper">
          {arr?.map((item) => (
            <Box className="dateWrapper">
              <Box className="dateBox">
                <Typography className="date">20</Typography>
                <Typography className="month">oct, 2022</Typography>
              </Box>
              <Box>
                <Typography className="text1">Visit History</Typography>
                <Typography className="text2">ER</Typography>
                <Typography className="text2">5 Reports</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </MedicalApprovalwrapper>
  );
};

export default VisitHistory;
