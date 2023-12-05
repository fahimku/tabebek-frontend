import React, { useState } from "react";
import { Grid, TableCell, TableRow } from "@mui/material";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import { HeadTitle } from "../../../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import GoBack from "../../../../../../components/ui/GoBack";
import NoData from "../../../../../../components/ui/NoData";
import MuiTable from "../../../../../../components/ui/MuiTable";

const AddupdateRequestQuatation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);

  return (
    <>
      <Grid container spacing={2} marginTop={0} marginBottom={0}>
        <Grid item xs={12}>
          <HeadTitle>
            <GoBack to="/purchase-orders/1" />
            {t("new request quotation")}
          </HeadTitle>
        </Grid>
        <Grid item xs={12} md={3}>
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
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="search"
            label={t("RFQ no.")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="search"
            label={t("request by(date)")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text="add product" />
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
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text="save & approve" />
          <MuiSubmitBtn text="save & draft" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdateRequestQuatation;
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
