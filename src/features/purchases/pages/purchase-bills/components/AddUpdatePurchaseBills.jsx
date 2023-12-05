import React, { useState } from "react";
import { Grid, MenuItem, TableCell, TableRow, Typography } from "@mui/material";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import DropDown from "../../../../../components/ui/DropDown";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import {
  HeadTitle,
  MoreIcon,
  SubTitle,
  SubTitleBox,
  TitleValue,
  TitleWrapper,
  Wrapper,
} from "../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiTextField from "../../../../../components/form/MuiTextField";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import GeneralDocuments from "../../../../../components/ui/GeneralDocuments";
import GoBack from "../../../../../components/ui/GoBack";
import NoData from "../../../../../components/ui/NoData";
import MuiTable from "../../../../../components/ui/MuiTable";
import { InvoiceBox } from "../../../../billing/styles";

const AddUpdatePurchaseBills = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);

  return (
    <>
      <Grid container spacing={2} marginBottom>
        <Grid item xs={12} md={6}>
          <TitleWrapper>
            <HeadTitle>{t("add bill")}</HeadTitle>
          </TitleWrapper>
          <Grid container spacing={2} marginBottom>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("reference")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("bill description")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("vendor")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("issue date")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("payment terms")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("due date")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("supply date")}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <TitleWrapper>
            <HeadTitle>{t("customer_details")}</HeadTitle>
          </TitleWrapper>
          <Grid container>
            <SubTitleBox item xs={6}>
              <SubTitle>{t("name")}</SubTitle>
              <TitleValue>{"viewSingleCustomer" || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6}>
              <SubTitle>{t("phone")}</SubTitle>
              <TitleValue>{"viewSingleCustomer" || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6}>
              <SubTitle>{t("email_id")}</SubTitle>
              <TitleValue>{"viewSingleCustomer" || "-"}</TitleValue>
            </SubTitleBox>
            <SubTitleBox item xs={6}>
              <SubTitle>{t("tax_number")}</SubTitle>
              <TitleValue>{"viewSingleCustomer" || "-"}</TitleValue>
            </SubTitleBox>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          {[1, 2, 3, 4]?.length !== 0 ? (
            <>
              <MuiTable headlist={titles}>
                {[1, 2, 3]?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.organization_name}</TableCell>
                    <TableCell>{item?.customer_code}</TableCell>
                    <TableCell>{item?.primary_email_id}</TableCell>
                    <TableCell>{item?.balance}</TableCell>
                    <TableCell>{item?.overdue}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            </>
          ) : (
            <NoData value={t("vendors")} />
          )}
        </Grid>
        <Grid item xs={12} md={9}></Grid>
        <Grid item xs={12} md={3}>
          <InvoiceBox>
            <Typography>Total before vat:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>vat value:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>total:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdatePurchaseBills;
const titles = [
  "#",
  "product",
  "desc.",
  "qty",
  "unit price",
  "inclusive",
  "discount",
  "total before vat",
  "vat(%)",
  "vat value",
  "amount",
];
