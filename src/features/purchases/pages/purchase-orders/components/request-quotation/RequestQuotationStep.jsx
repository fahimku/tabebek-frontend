import React, { useState } from "react";
import { Grid, IconButton, MenuItem, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../../../../components/ui/MuiTable";
import NoData from "../../../../../../components/ui/NoData";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import DropDown from "../../../../../../components/ui/DropDown";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const RequestQuatationStep = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);
  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom={0}
        marginTop={0}
        component="form"
        noValidate
      >
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            text={t("new request quatation")}
            width="11rem"
            onClick={() => navigate("/purchase-orders/add-request-quatation")}
          />
          <MuiSubmitBtn
            text={t("export")}
            width="5rem"
            // onClick={() => navigate("/purchase-orders/add-purchase-orders")}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("request no.")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("purpose")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("status")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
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
        <Grid item xs={2}>
          <MuiSubmitBtn text={t("filter")} />
        </Grid>
        <Grid item xs={12}>
          {[1, 2, 3, 4]?.length !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {[1, 2, 3]?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.organization_name}</TableCell>
                    <TableCell>{item?.customer_code}</TableCell>
                    <TableCell>{item?.primary_email_id}</TableCell>
                    <TableCell>{item?.balance}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => setMenu1(event.currentTarget)}
                      >
                        <MoreHorizIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("services_per_page")}
              count={customersList?.total_rows}
            /> */}
            </>
          ) : (
            <NoData value={t("material requests")} />
          )}
        </Grid>
      </Grid>

      <DropDown
        ddlist={[]}
        ddWidth="5rem"
        control={menu1}
        setcontrol={setMenu1}
      >
        <MenuItem>edit</MenuItem>
        <MenuItem>delete</MenuItem>
        <MenuItem>view</MenuItem>
      </DropDown>
    </>
  );
};

export default RequestQuatationStep;

const serviceTitles = [
  "date",
  "purchase request no.",
  "req. no.",
  "required date",
  "stock type",
  "status",
  "action",
];
