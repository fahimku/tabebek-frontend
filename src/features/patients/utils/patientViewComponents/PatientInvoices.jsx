import { Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import { t } from "i18next";
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MedicalApprovalwrapper } from "../../styles";

const PatientInvoices = () => {
  const { PatientDetailObj } = useSelector((state) => state.PatientSlice);
  const { invocieHistory } = PatientDetailObj;
  var arr = [1, 2, 3, 4];
  return (
    <MedicalApprovalwrapper>
      <Box className="titleWrapper">
        <Typography className="title">{t("Patient Invoices")}</Typography>
        <Link to="#">{t("view details")}</Link>
      </Box>
      <Box
        className="ourterWrapper"
        sx={{
          height: "19rem",
        }}
      >
        <Box className="listWrapper">
          {invocieHistory?.map((item) => (
            <Box className="dateWrapper" key={item?.id}>
              <Box
                className="dateBox"
                sx={{
                  backgroundColor: "#B940CD !important",
                }}
              >
                <Typography className="date">20</Typography>
                <Typography className="month">oct, 2022</Typography>
              </Box>
              <Box>
                <Typography className="text1">{item?.invoice_id}</Typography>
                <Typography className="text2">{item?.invoice_type}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </MedicalApprovalwrapper>
  );
};

export default PatientInvoices;
