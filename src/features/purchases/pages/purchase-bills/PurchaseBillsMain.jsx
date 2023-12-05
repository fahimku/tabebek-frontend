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

const PurchaseBillsMain = () => {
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
            <HeadTitle>{t("purchase bills")}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text={t("new bill")}
                onClick={() => navigate("/purchase-bills/add-purchase-bill")}
              />
              <MuiSubmitBtn
                text={t("manage receipts")}
                onClick={() => navigate("#")}
              />
              <MuiIcon
                statusImage={
                  <MoreIcon
                    onClick={(event) => setMenu1(event.currentTarget)}
                  />
                }
              />
              <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
                <MenuItem>manage receipts</MenuItem>
                <MenuItem>new ventor receipt</MenuItem>
                <MenuItem
                // onClick={() => setShow1(true)}
                >
                  import
                </MenuItem>
                <MenuItem>export</MenuItem>
              </DropDown>
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={2}>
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
        <Grid item xs={6} md={2}>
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
            label={t("min")}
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
            label={t("max")}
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
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("from")}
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
            label={t("to")}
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
            label={t("main branch")}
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

export default PurchaseBillsMain;
const serviceTitles = [
  "reference",
  "vendor name",
  "issue date",
  "amount",
  "balance",
  "overdue",
  "status",
  "action",
];
