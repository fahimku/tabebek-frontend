import { Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import { t } from "i18next";
import React from "react";
import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";
import { SubTitle, TitleValue } from "../../../../services/shared/sharedStyle";
import { MedicalApprovalwrapper } from "../../styles";

const InsuranceDetails = () => {
  const { PatientDetailObj } = useSelector((state) => state.PatientSlice);
  const { insuranceCompanyInformation } = PatientDetailObj;
  return (
    <>
      <MedicalApprovalwrapper
        sx={{
          height: "19.3rem",
        }}
      >
        <Box className="titleWrapper">
          <Typography className="title">{t("Insurance Details")}</Typography>
          {/* <Link to="#">{t("view details")}</Link> */}
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Company" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.company_name || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Holder" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.policy_holder_name || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"classs" || "-"}</SubTitle>
          <TitleValue>{insuranceCompanyInformation?.class || "-"}</TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"share" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.coinsurance_patient_share || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"insurance max." || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.coinsurance_maximum || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Approval limit" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.approval_limit || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Policy number" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.policy_number || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Insurance code" || "-"}</SubTitle>
          <TitleValue>{insuranceCompanyInformation?.code || "-"}</TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Start date" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.start_date || "-"}
          </TitleValue>
        </Box>
        <Box className="titleWrapper">
          <SubTitle>{"Expires on" || "-"}</SubTitle>
          <TitleValue>
            {insuranceCompanyInformation?.expiry_date || "-"}
          </TitleValue>
        </Box>
      </MedicalApprovalwrapper>
    </>
  );
};

export default InsuranceDetails;
