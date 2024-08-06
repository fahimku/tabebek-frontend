import { Grid } from "@mui/material";
import { t } from "i18next";
import React from "react";
import { useSelector } from "react-redux";
import {
  HeadTitle,
  SubTitle,
  SubTitleBox,
  TitleValue,
  TitleWrapper,
} from "../../../../../services/shared/sharedStyle";

const CustomerDetail = () => {
  const { viewSingleCustomer } = useSelector((state) => state.InsuranceSlice);
  // console.log(viewSingleCustomer)

  return (
    <Grid container> 
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t("customer_details")}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <SubTitleBox item xs={6}>
        <SubTitle>{t("name")}</SubTitle>lp
        <TitleValue>{viewSingleCustomer?.name || "-"}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t("phone")}</SubTitle>
        <TitleValue>{viewSingleCustomer?.phone || "-"}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t("email_id")}</SubTitle>
        <TitleValue>{viewSingleCustomer?.email || "-"}</TitleValue>
      </SubTitleBox>
      <SubTitleBox item xs={6}>
        <SubTitle>{t("tax_number")}</SubTitle>
        <TitleValue>{viewSingleCustomer?.tax_number || "-"}</TitleValue>
      </SubTitleBox>
    </Grid>
  );
};

export default CustomerDetail;
