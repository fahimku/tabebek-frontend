import React, { useState } from "react";
import { Grid, TableCell, TableRow, Typography } from "@mui/material";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import {
  HeadTitle,
  SubTitle,
  SubTitleBox,
  TitleValue,
} from "../../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import GoBack from "../../../../../../components/ui/GoBack";
import NoData from "../../../../../../components/ui/NoData";
import MuiTable from "../../../../../../components/ui/MuiTable";
import { InvoiceBox } from "../../../../../billing/styles";

const AddupdatePurchaseOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);

  return (
    <>
      <Grid container spacing={2} marginBottom={0} marginTop={0}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} marginBottom>
            <Grid item xs={12}>
              <HeadTitle>
                <GoBack to="/purchase-orders/3" />
                {t("new purchase order")}
              </HeadTitle>
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="search"
                label={t("order no.")}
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
                label={t("order description")}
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
                label={t("expiry date")}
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
          <Grid container>
            <Grid item xs={12}>
              <HeadTitle>{t("vendor details")}</HeadTitle>
            </Grid>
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
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn
                text={t("add more")}
                width="7rem"
                // onClick={() => navigate("/purchase-orders/add-purchase-orders")}
              />
            </Grid>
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
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            text={t("save and approve")}
            width="9rem"
            // onClick={() => navigate("/purchase-orders/add-purchase-orders")}
          />
          <MuiSubmitBtn
            text={t("save as draft")}
            width="9rem"
            // onClick={() => navigate("/purchase-orders/add-purchase-orders")}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdatePurchaseOrder;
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
