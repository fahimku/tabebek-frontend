import React, { useState } from "react";
import { Grid, MenuItem, TableCell, TableRow } from "@mui/material";
import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";
import DropDown from "../../../../components/ui/DropDown";
import MuiIcon from "../../../../components/ui/MuiIcon";
import {
  HeadTitle,
  MoreIcon,
  TitleWrapper,
  Wrapper,
} from "../../../../services/shared/sharedStyle";
import { t } from "i18next";
import MuiTextField from "../../../../components/form/MuiTextField";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import NoData from "../../../../components/ui/NoData";
import MuiTable from "../../../../components/ui/MuiTable";

const VendorPaymentMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [menu1, setMenu1] = useState(null);

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component="form"
        noValidate
        // onSubmit={handleSubmit(handleFilter)}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t("vendor payment")}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text={t("new payment")}
                onClick={() => navigate("/vendor-payment/add-vendor-payment")}
               />
              <MuiIcon
                statusImage={
                  <MoreIcon
                    onClick={(event) => setMenu1(event.currentTarget)}
                  />
                }
              />
              <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
                <MenuItem>export</MenuItem>
              </DropDown>
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("search")}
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
            label={t("select branch")}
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
      </Grid>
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
                <TableCell>{item?.overdue}</TableCell>
                <TableCell
                // sx={{
                //   color: (t) =>
                //     item?.status === "Active"
                //       ? t.palette.success.light
                //       : t.palette.error.main,
                // }}
                >
                  {item?.status}
                </TableCell>
                <TableCell align="center">
                  {/* {customers?.edit && (
                      <MuiIcon
                        statusImage={
                          <BorderColorIcon
                            onClick={() =>
                              navigate(`/customers/update/${item?.id}`)
                            }
                          />
                        }
                      />
                    )}
                    {customers?.delete && (
                      <MuiIcon
                        statusImage={
                          <DeleteIcon
                            onClick={() => {
                              setActionId(item?.id);
                              setOpenDelete(true);
                            }}
                          />
                        }
                      />
                    )}
                    {customers?.view && (
                      <MuiIcon
                        statusImage={
                          <VisibilityIcon
                            onClick={() =>
                              navigate(`/customers/view/${item?.id}`)
                            }
                          />
                        }
                      />
                    )}
                    <MuiIcon
                      statusImage={
                        <PowerSettingsNewIcon
                          onClick={() => handleCustomerStatus(item?.id)}
                        />
                      }
                    /> */}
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
        <NoData value={t("vendors")} />
      )}
    </>
  );
};

export default VendorPaymentMain;
const serviceTitles = [
  "date",
  "payment no.",
  "paid fom",
  "description",
  "paid amount",
  "advanced applied",
  "status",
  "action",
];
