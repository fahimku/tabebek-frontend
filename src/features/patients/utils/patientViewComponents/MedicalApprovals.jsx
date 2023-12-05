import { Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import { t } from "i18next";
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MedicalApprovalwrapper } from "../../styles";

const MedicalApprovals = () => {
  const { PatientDetailObj } = useSelector((state) => state.PatientSlice);
  const { approvalHistory } = PatientDetailObj;

  return (
    <MedicalApprovalwrapper>
      <Box className="titleWrapper">
        <Typography className="title">{t("Medical Approval")}</Typography>
        <Link to="#">{t("view details")}</Link>
      </Box>
      <Box
        className="ourterWrapper"
        sx={{
          height: "19rem",
        }}
      >
        <Box className="listWrapper">
          {approvalHistory?.map((item) => (
            <Box className="dateWrapper" key={item?.id}>
              <Box
                className="dateBox"
                sx={{
                  backgroundColor: "#4092CD !important",
                }}
              >
                <Typography className="date">20</Typography>
                <Typography className="month">oct, 2022</Typography>
              </Box>
              <Box>
                <Typography className="text1">
                  {item?.approval_no || "-"}
                </Typography>
                {/* <Typography className="text2">
                  {item?.approval_status || "-"}
                </Typography> */}
                <Typography className="text2">
                  {item?.invoice_no || "-"}
                </Typography>
              </Box>
              <Box className="number">{item?.approval_status || "-"}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </MedicalApprovalwrapper>
  );
};

export default MedicalApprovals;
