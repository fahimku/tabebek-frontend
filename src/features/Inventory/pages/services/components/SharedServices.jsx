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
import {
  HeadTitle,
  TitleWrapper,
  Wrapper,
} from "../../../../../services/shared/sharedStyle";
import MuiTextField from "../../../../../components/form/MuiTextField";
import MuiToggle from "../../../../../components/ui/MuiToggle";
import {
  DeleteSharedServices,
  GetSharedServices,
  RestoreSharedService,
} from "../config/ServicesApi";
import NoData from "../../../../../components/ui/NoData";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import MuiModal from "../../../../../components/ui/MuiModal";
import { handleServiceClone } from "../config/ServiceSlice";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import GoBack from "../../../../../components/ui/GoBack";
import PermissionsGate from "../../../../../routes/permissions/PermissionsGate";

const SharedServices = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sharedServicesList } = useSelector((state) => state.ServiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_share_with_branch } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [serviceType, setServiceType] = useState("Active");
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [search, setSearch] = useState("");

  const serviceTitles = [
    t("shared_services"),
    t("shared_branches"),
    t("sharing_date"),
    t("shared_by"),
    t("action"),
  ];
  const body = {
    business_unit_id: "",
    start_point: page1,
    limit: rowsPerPage1,
    type: serviceType,
    serach: "",
  };

  useEffect(() => {
    dispatch(GetSharedServices(body));
    dispatch(handleServiceClone(null));
    if (isConfirm) {
      dispatch(
        DeleteSharedServices({
          actionId,
          type: serviceType === "Active" ? "delete" : "forceDelete",
        })
      ).then(() => {
        dispatch(GetSharedServices(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [page1, rowsPerPage1, serviceType, isConfirm]);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/list" />
          {t("shared_services")}
        </HeadTitle>
        <Wrapper>
          {service_share_with_branch?.add && (
            <MuiSubmitBtn
              text={t("new_sharing")}
              onClick={() => navigate("/services/list/shared-list/create")}
            />
          )}
          <MuiSubmitBtn text={t("export")} onClick={() => navigate("#")} />
        </Wrapper>
      </TitleWrapper>
      <PermissionsGate access={service_share_with_branch?.view}>
        <Grid container spacing={2}>
          <Grid item xs={6} md={10}>
            <MuiTextField
              name="search"
              label={t("search")}
              inputValue={search}
              changehandler={(newValue) => setSearch(newValue)}
            />
          </Grid>
          <Grid item xs={2}>
            <MuiSubmitBtn
              text={t("search")}
              onClick={() => dispatch(GetSharedServices(body))}
            />
          </Grid>
        </Grid>
        <Box mt={2}>
          <MuiToggle>
            <ToggleButton
              value="active"
              sx={{ display: "block" }}
              onClick={() => setServiceType("Active")}
            >
              {t("active")}
              <sub>{`(${sharedServicesList?.total_active_shared_service})`}</sub>
            </ToggleButton>
            <ToggleButton
              value="archived"
              sx={{ display: "block" }}
              onClick={() => setServiceType("Archived")}
            >
              {t("archived")}
              <sub>{`(${sharedServicesList?.total_archived_shared_service})`}</sub>
            </ToggleButton>
          </MuiToggle>
          {sharedServicesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {sharedServicesList?.data?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.group_name}</TableCell>
                    <TableCell>{item.shared_branch}</TableCell>
                    <TableCell>{item.sharing_date}</TableCell>
                    <TableCell>{item.shared_by}</TableCell>
                    <TableCell align="center">
                      {service_share_with_branch?.add && (
                        <MuiIcon
                          statusImage={
                            <ContentCopyIcon
                              onClick={() => {
                                dispatch(handleServiceClone(item?.id));
                                navigate(`/services/list/shared-list/create`);
                              }}
                            />
                          }
                        />
                      )}
                      {service_share_with_branch?.edit && (
                        <MuiIcon
                          statusImage={
                            <BorderColorIcon
                              onClick={() => {
                                navigate(
                                  `/services/list/shared-list/update/${item?.id}`
                                );
                              }}
                            />
                          }
                        />
                      )}
                      {service_share_with_branch?.delete && (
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
                                dispatch(RestoreSharedService(item?.id)).then(
                                  () => {
                                    dispatch(GetSharedServices(body));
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
                label={t("shared_services_per_page")}
                count={sharedServicesList?.total_rows}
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

export default SharedServices;
