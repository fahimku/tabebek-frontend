import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  MenuItem,
  TableCell,
  TableRow,
  ToggleButton,
  Typography,
} from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import {
  HeadTitle,
  MoreIcon,
  TitleWrapper,
  Wrapper,
} from "../../../../services/shared/sharedStyle";
import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../../components/form/MuiTextField";
import MuiIcon from "../../../../components/ui/MuiIcon";
import MuiTable from "../../../../components/ui/MuiTable";
import MuiPagination from "../../../../components/form/MuiPagination";
import NoData from "../../../../components/ui/NoData";
import MuiModal from "../../../../components/ui/MuiModal";
import MuiToggle from "../../../../components/ui/MuiToggle";
import { DeletePolicy, GetPolicies, RestorePolicy } from "./config/PolicyApi";
import ImportModal from "../../../../components/ui/ImportModal";
import { ExportFile } from "../../../../services/shared/SharedApi";
import DropDown from "../../../../components/ui/DropDown";
import GoBack from "../../../../components/ui/GoBack";

const PolicyMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { policiesList } = useSelector((state) => state.PolicySlice);
  // console.log(policiesList);

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [policyType, setPolicyType] = useState("Active");

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: policyType,
    search: "",
    corporate_type: "",
  };

  useEffect(() => {
    dispatch(GetPolicies(body));
  }, [page1, rowsPerPage1, policyType]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePolicy({
          id: actionId,
          type: policyType === "Active" ? "delete" : "forceDelete",
        })
      ).then(() => {
        dispatch(GetPolicies(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    body.corporate_type = data.corporate_type;
    body.search = data.search;
    dispatch(GetPolicies(body));
  };

  //   const handleCustomerStatus = (statusId) => {
  //     dispatch(ChangeCustomerStatus(statusId)).then(() => {
  //       dispatch(GetCustomers(body));
  //     });
  //   };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance" />
          {t("policies")}
        </HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            text={t("add_new")}
            onClick={() => navigate("/insurance/policy/create")}
          />
          <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
          {/* menu */}
          <DropDown ddlist={[]} control={show} setcontrol={setShow}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile("insurance_policy"))}>
              export
            </MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <Grid
        container
        spacing={2}
        marginTop
        marginBottom
        component="form"
        noValidate
        onSubmit={handleSubmit(handleFilter)}
      >
        <Grid item xs={6} md={3}>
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
        {/* <Grid item xs={12} md={6}>
          <MuiSelect
            label={t("corporate_type")}
            name="corporate_type"
            control={control}
            rules={{
              required: true,
            }}
          >
            {corporateTypeList?.map((item) => (
              <MenuItem align="center" value={item?.title}>
                {item.title}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid> */}
        <Grid item xs={2}>
          <MuiSubmitBtn text={t("filter")} />
        </Grid>
      </Grid>
      <Box mt={3}>
        <MuiToggle>
          <ToggleButton value="active" onClick={() => setPolicyType("Active")}>
            {t("active")}
            <sub>{`(${policiesList?.total_active_policy})`}</sub>
          </ToggleButton>
          <ToggleButton
            value="archived"
            onClick={() => setPolicyType("Archived")}
          >
            {t("Expired")}
            <sub>{`(${policiesList?.total_archived_policy})`}</sub>
          </ToggleButton>
        </MuiToggle>
        {policiesList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={Titles}>
              {policiesList?.data?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.policy_number}</TableCell>
                  <TableCell>{item?.policy_holder_name}</TableCell>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell>{item?.expiry_date}</TableCell>
                  <TableCell
                    sx={{
                      color: (t) =>
                        item?.status === "Active"
                          ? t.palette.success.light
                          : t.palette.error.main,
                    }}
                  >
                    {item?.status}
                  </TableCell>
                  <TableCell align="center">
                    <MuiIcon
                      statusImage={
                        <BorderColorIcon
                          onClick={() =>
                            navigate(`/insurance/policy/update/${item?.id}`)
                          }
                        />
                      }
                    />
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
                    {/* {policyType === "Archived" ? (
                      <MuiIcon
                        statusImage={
                          <SettingsBackupRestoreIcon
                            onClick={() =>
                              dispatch(RestorePolicy(item?.id)).then(() => {
                                dispatch(GetPolicies(body));
                              })
                            }
                          />
                        }
                      />
                    ) : (
                      ""
                    )} */}
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("policies per page")}
              count={policiesList?.total_rows}
            />
          </>
        ) : (
          <NoData
            value={
              policyType === "Active"
                ? t("active policies companies")
                : t("archived policies companies")
            }
          />
        )}
      </Box>
      <MuiModal
        size="xs"
        open={openDelete}
        close={() => setOpenDelete(false)}
        isdelete={setIsConfirm}
      >
        <Typography align="center">{t("delete_confirmation_msg")}</Typography>
      </MuiModal>
      <ImportModal
        open={show1}
        close={() => setShow1(false)}
        name="policy"
        type="insurance_policy"
      />
    </>
  );
};

export default PolicyMain;

const Titles = [
  "policy code",
  "policy name",
  "insurance company",
  "expiry date",
  "status",
  "action",
];
