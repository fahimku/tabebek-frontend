import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TableCell,
  TableRow,
  ToggleButton,
  Typography,
} from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import MuiPagination from "../../../../../components/form/MuiPagination";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../../../components/ui/MuiTable";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import {
  HeadTitle,
  TitleWrapper,
  Wrapper,
} from "../../../../../services/shared/sharedStyle";
import MuiTextField from "../../../../../components/form/MuiTextField";
import { useForm } from "react-hook-form";
import MuiToggle from "../../../../../components/ui/MuiToggle";
import {
  DeleteSharedPackage,
  GetSharedPackages,
  RestoreSharedPackage,
} from "../config/PackagesApi";
import NoData from "../../../../../components/ui/NoData";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import MuiModal from "../../../../../components/ui/MuiModal";
import { handlePackageClone } from "../config/PackagesSlice";
import GoBack from "../../../../../components/ui/GoBack";
import PermissionsGate from "../../../../../routes/permissions/PermissionsGate";

const SharedPackages = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, watch } = useForm();
  const { sharedPackagesList } = useSelector((state) => state.PackagesSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { package_share_with_branch } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [serviceType, setServiceType] = useState("Active");
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    business_unit_id: "",
    start_point: page1,
    limit: rowsPerPage1,
    type: serviceType,
    serach: watch("search"),
  };

  useEffect(() => {
    dispatch(GetSharedPackages(body));
    dispatch(handlePackageClone(null));
    if (isConfirm) {
      dispatch(
        DeleteSharedPackage({
          actionId,
          type: serviceType === "Active" ? "delete" : "forceDelete",
        })
      ).then(() => {
        dispatch(GetSharedPackages(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [page1, rowsPerPage1, serviceType, isConfirm]);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/packages/list" />
          {t("shared_packages")}
        </HeadTitle>
        <Wrapper>
          {package_share_with_branch?.view && (
            <MuiSubmitBtn
              text={t("new_sharing")}
              onClick={() => navigate("/services/packages/shared-list/create")}
            />
          )}
          <MuiSubmitBtn text={t("export")} onClick={() => navigate("#")} />
        </Wrapper>
      </TitleWrapper>
      <PermissionsGate access={package_share_with_branch?.view}>
        <Grid
          container
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => dispatch(GetSharedPackages(body)))}
        >
          <Grid item xs={6} md={4}>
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
          <Grid item xs={2}>
            <MuiSubmitBtn text={t("search")} />
          </Grid>
        </Grid>
        <Box mt={3}>
          <MuiToggle>
            <ToggleButton
              value="active"
              sx={{ display: "block" }}
              onClick={() => setServiceType("Active")}
            >
              {t("active")}
              <sub>{`(${sharedPackagesList?.total_active_shared_package})`}</sub>
            </ToggleButton>
            <ToggleButton
              value="archived"
              sx={{ display: "block" }}
              onClick={() => setServiceType("Archived")}
            >
              {t("archived")}
              <sub>{`(${sharedPackagesList?.total_archived_shared_package})`}</sub>
            </ToggleButton>
          </MuiToggle>
          {sharedPackagesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {sharedPackagesList?.data?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.group_name}</TableCell>
                    <TableCell>{item.shared_branch}</TableCell>
                    <TableCell>{item.sharing_date}</TableCell>
                    <TableCell>{item.shared_by}</TableCell>
                    <TableCell align="center">
                      {package_share_with_branch?.add && (
                        <MuiIcon
                          statusImage={
                            <ContentCopyIcon
                              onClick={() => {
                                dispatch(handlePackageClone(item?.id));
                                navigate(
                                  `/services/packages/shared-list/create`
                                );
                              }}
                            />
                          }
                        />
                      )}
                      {package_share_with_branch?.edit && (
                        <MuiIcon
                          statusImage={
                            <BorderColorIcon
                              onClick={() => {
                                navigate(
                                  `/services/packages/shared-list/update/${item?.id}`
                                );
                              }}
                            />
                          }
                        />
                      )}
                      {package_share_with_branch?.delete && (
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
                      {serviceType === "Archived" ? (
                        <MuiIcon
                          statusImage={
                            <SettingsBackupRestoreIcon
                              onClick={() =>
                                dispatch(RestoreSharedPackage(item?.id)).then(
                                  () => {
                                    dispatch(GetSharedPackages(body));
                                  }
                                )
                              }
                            />
                          }
                        />
                      ) : (
                        ""
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t("shared_packages_per_page")}
                count={sharedPackagesList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t("active_services")} />
          )}
        </Box>
      </PermissionsGate>
      <MuiModal
        size="xs"
        open={openDelete}
        close={() => setOpenDelete(false)}
        isdelete={setIsConfirm}
      >
        <Typography align="center">{t("delete_confirmation_msg")}</Typography>
      </MuiModal>
    </>
  );
};

export default SharedPackages;

const serviceTitles = [
  "shared_services",
  "shared_branches",
  "sharing_date",
  "shared_by",
  "action",
];
