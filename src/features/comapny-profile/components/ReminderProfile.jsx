import { Grid, TableCell, TableRow, Typography } from "@mui/material";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import NoData from "../../../components/ui/NoData";
import {
  AddReminderProfile,
  DeleteReminderProfile,
  GetDeliveryMethod,
  GetReminderProfile,
  GetTemplateType,
  UpdateReminderProfile,
} from "../config/CompanyProfileApi";
import { useEffect } from "react";
import MuiModal from "../../../components/ui/MuiModal";
import MuiPagination from "../../../components/form/MuiPagination";
import MuiTextField from "../../../components/form/MuiTextField";
import MuiSelect from "../../../components/form/MuiSelect";
import { HeadTitle, TitleWrapper } from "../../../services/shared/sharedStyle";
import { useForm } from "react-hook-form";
import { t } from "i18next";
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../components/ui/MuiTable";
import MuiIcon from "../../../components/ui/MuiIcon";
import PermissionsGate from "../../../routes/permissions/PermissionsGate";

const ReminderProfile = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { deliveryMethodList, templateTypeList, reminderProfileList } =
    useSelector((state) => state.CompanyProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { reminder_profile } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [reminderMode, setReminderMode] = useState(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
  };

  useEffect(() => {
    dispatch(GetDeliveryMethod());
    dispatch(GetTemplateType());
    dispatch(GetReminderProfile(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteReminderProfile(actionId)).then(() => {
        dispatch(GetReminderProfile(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleUpdateReminderView = (selectedItem) => {
    setReminderMode(selectedItem.id);

    setValue("delivery_method_id", selectedItem.delivery_method_id);
    setValue("template_type_id", selectedItem.template_type_id);
    setValue("template_name", selectedItem.template_name);
    setValue("subject", selectedItem.subject);
    setValue("remimder_before_minutes", selectedItem.remimder_before_minutes);
    setValue("message", selectedItem.message);
  };

  const handleReminderProfile = (data) => {
    if (reminderMode !== null) {
      dispatch(
        UpdateReminderProfile({
          reminderMode,
          reminderObj: data,
        })
      ).then(() => {
        dispatch(GetReminderProfile(body));
        reset();
        setReminderMode("");
      });
    } else {
      dispatch(AddReminderProfile(data)).then(() => {
        dispatch(GetReminderProfile(body));
        reset();
        setReminderMode(null);
      });
    }
  };

  const Titles = [
    "delivery_method",
    "template_type",
    "template_name",
    "subject",
    "reminder_minutes",
    "actions",
  ];

  return (
    <>
      <PermissionsGate access={reminder_profile?.edit || reminder_profile?.add}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleReminderProfile)}
          onReset={() => reset()}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t("reminder_profile")}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSelect
              list={templateTypeList?.data}
              label={t("delivery_method")}
              name="delivery_method_id"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSelect
              list={deliveryMethodList?.data}
              label={t("template_type")}
              name="template_type_id"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t("template_name")}
              name="template_name"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t("reminder_before_minutes")}
              name="remimder_before_minutes"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t("subject")}
              name="subject"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t("message")}
              name="message"
              multiline
              rows={5}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              variant="contained"
              text={reminderMode !== null ? t("update") : t("save")}
            />
            <MuiSubmitBtn
              bgColor="#FF706F"
              variant="contained"
              type="reset"
              endIcon={<FlipCameraAndroidIcon />}
              text={t("reset")}
            />
          </Grid>
        </Grid>
      </PermissionsGate>
      <PermissionsGate access={reminder_profile?.view}>
        <Grid container spacing={2} marginTop>
          <Grid item xs={12}>
            {reminderProfileList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={Titles}>
                  {reminderProfileList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.delivery_method_id}</TableCell>
                      <TableCell>{item.template_type_id}</TableCell>
                      <TableCell>{item.template_name}</TableCell>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>{item.remimder_before_minutes}</TableCell>
                      <TableCell align="center">
                        {reminder_profile?.delete && (
                          <MuiIcon
                            statusImage={
                              <DeleteIcon
                                onClick={() => {
                                  setActionId(item.id);
                                  setOpenDelete(true);
                                }}
                              />
                            }
                          />
                        )}
                        {reminder_profile?.delete && (
                          <MuiIcon
                            statusImage={
                              <BorderColorIcon
                                onClick={() => handleUpdateReminderView(item)}
                              />
                            }
                          />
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
                  label={t("reminders_per_page")}
                  count={reminderProfileList?.total_rows}
                />
              </>
            ) : (
              <NoData value={t("reminder profile")} />
            )}
            <MuiModal
              size="xs"
              open={openDelete}
              close={() => setOpenDelete(false)}
              isdelete={setIsConfirm}
            >
              <Typography align="center">
                {t("delete_confirmation_msg")}
              </Typography>
            </MuiModal>
          </Grid>
        </Grid>
      </PermissionsGate>
    </>
  );
};

export default ReminderProfile;
