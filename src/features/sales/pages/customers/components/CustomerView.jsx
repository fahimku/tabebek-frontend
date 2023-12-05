import { Grid } from "@mui/material";
import { t } from "i18next";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import {
  HeadTitle,
  SubTitle,
  SubTitleBox,
  TitleValue,
  TitleWrapper,
  ViewPageGrid,
} from "../../../../../services/shared/sharedStyle";
import { ViewCustomer } from "../config/CustomerApi";

const CustomerView = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    singleCustomer: {
      bank_account_format,
      bank_account_iban,
      bank_account_number,
      bank_account_swift,
      bank_account_title,
      credit_limit,
      customer_code,
      name,
      organization_name,
      payment_terms,
      pos_customer,
      primary_contact_number,
      primary_email_id,
      secondary_contact_number,
      secondary_email_id,
      shipping_city,
      shipping_country_id,
      shipping_postal_code,
      shipping_state,
      shipping_street_name,
      status,
      tax_number,
      website,
    },
  } = useSelector((state) => state.CustomerSlice);

  useEffect(() => {
    if (id) {
      dispatch(ViewCustomer(id));
    }
  }, []);

  return (
    <>
      <ViewPageGrid container spacing={2}>
        <SubTitleBox item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t("customer_details")}</HeadTitle>
            {/* {roleHasPermissionList?.business_unit?.edit && ( */}
            <MuiSubmitBtn
              text={t("update")}
              onClick={() => navigate(`/customers/update/${id}`)}
            />
            {/* )} */}
          </TitleWrapper>
        </SubTitleBox>

        <Grid item xs={12} lg={6}>
          <Grid container>
            <SubTitleBox item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t("contact_details")}</HeadTitle>
              </TitleWrapper>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("name")}</SubTitle>
              <TitleValue>{name || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("pos")}</SubTitle>
              <TitleValue>{organization_name || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("email")}</SubTitle>
              <TitleValue>{primary_email_id || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("contact_no")}</SubTitle>
              <TitleValue>{primary_contact_number || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("tax_number")}</SubTitle>
              <TitleValue>{tax_number || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("organization")}</SubTitle>
              <TitleValue>{organization_name || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("branch")}</SubTitle>
              <TitleValue>{"branch*" || "-"}</TitleValue>
            </SubTitleBox>

            <SubTitleBox item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t("billing_details")}</HeadTitle>
              </TitleWrapper>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("bank_account_title")}</SubTitle>
              <TitleValue>{bank_account_title || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("bank_account_number")}</SubTitle>
              <TitleValue>{bank_account_number || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("bank_account_iban")}</SubTitle>
              <TitleValue>{bank_account_iban || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("bank_account_swift")}</SubTitle>
              <TitleValue>{bank_account_swift || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("bank_account_format")}</SubTitle>
              <TitleValue>{bank_account_format || "-"}</TitleValue>
            </SubTitleBox>
          </Grid>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Grid container>
            <SubTitleBox item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t("shipping_address")}</HeadTitle>
              </TitleWrapper>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("street_name")}</SubTitle>
              <TitleValue>{shipping_street_name || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("city")}</SubTitle>
              <TitleValue>{shipping_city || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("state")}</SubTitle>
              <TitleValue>{shipping_state || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("postal_code")}</SubTitle>
              <TitleValue>{shipping_postal_code || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("country")}</SubTitle>
              <TitleValue>{shipping_country_id?.label || "-"}</TitleValue>
            </SubTitleBox>

            <SubTitleBox item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t("billing_address")}</HeadTitle>
              </TitleWrapper>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("street_name")}</SubTitle>
              <TitleValue>{shipping_street_name || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("city")}</SubTitle>
              <TitleValue>{shipping_city || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("state")}</SubTitle>
              <TitleValue>{shipping_state || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("postal_code")}</SubTitle>
              <TitleValue>{shipping_postal_code || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6} sm={4} xxl={3}>
              <SubTitle>{t("country")}</SubTitle>
              <TitleValue>{shipping_country_id?.label || "-"}</TitleValue>
            </SubTitleBox>
          </Grid>
        </Grid>
      </ViewPageGrid>
    </>
  );
};

export default CustomerView;
