import React, { useState } from "react";
import { Grid, TableCell, TableRow, Typography } from "@mui/material";
import {
  HeadTitle,
  TitleWrapper,
  Wrapper,
} from "../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiTextField from "../../../../../components/form/MuiTextField";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import NoData from "../../../../../components/ui/NoData";
import MuiTable from "../../../../../components/ui/MuiTable";
import { InvoiceBox } from "../../../../billing/styles";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";

const AddupdateVendorPayment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);

  return (
    <>
      <Grid container spacing={2} marginBottom>
        <TitleWrapper>
          <HeadTitle>{t("new payment")}</HeadTitle>
          <MuiCheckBox value={true} label="advance?" />
        </TitleWrapper>
        <Grid container spacing={2} marginBottom>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("branch")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("payment no.")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("ap account")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("vendor name")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("payment mode")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("advance available")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("paid amount")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("paid from")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("apply advanced")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("date")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="search"
              label={t("advanced account")}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="search"
              label={t("memo")}
              multiline={true}
              rows={3}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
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
            <Typography>Total due for select invoice:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>paid amount:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
          <InvoiceBox>
            <Typography>advance applied:</Typography>
            <Typography>234</Typography>
          </InvoiceBox>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text={t("save and approve")} width="9rem" />
          <MuiSubmitBtn text={t("save as draft")} width="9rem" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdateVendorPayment;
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
