import React, { useEffect } from "react";
import { FormGroup, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AddUpdateQuickSettings, GetQuickSettings } from "../config/UsersApi";
import { useParams } from "react-router-dom";
import MuiCheckBox from "../../../../components/form/MuiCheckBox";
import { useForm } from "react-hook-form";
import { t } from "i18next";
import {
  BtnWrapper,
  HeadTitle,
  TitleWrapper,
} from "../../../../services/shared/sharedStyle";
import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";

const QuickSettings = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();
  const { singleUserData } = useSelector((state) => state.UsersSlice);

  useEffect(() => {
    if (singleUserData?.id || id) {
      dispatch(GetQuickSettings(singleUserData?.id || id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue("see_income", data?.see_income);
          setValue("allow_status_change", data?.allow_status_change);
          setValue("make_dimension", data?.make_dimension);
          setValue("is_practitioner", data?.is_practitioner);
          setValue(
            "allow_multiple_appointments",
            data?.allow_multiple_appointments
          );
          setValue("is_pos", data?.is_pos);
          setValue("inventory_request", data?.inventory_request);
        });
    }
  }, []);

  const handleAddQuickSettings = (data) => {
    dispatch(
      AddUpdateQuickSettings({
        user_id: singleUserData?.id || id,
        see_income: data?.see_income || false,
        allow_status_change: data?.allow_status_change || false,
        make_dimension: data?.make_dimension || false,
        is_practitioner: data?.is_practitioner || false,
        allow_multiple_appointments: data?.allow_multiple_appointments || false,
        is_pos: data?.is_pos || false,
        inventory_request: data?.inventory_request || false,
      })
    ).then(() => {
      dispatch(GetQuickSettings(singleUserData?.id || id));
    });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit(handleAddQuickSettings)}
      >
        <Grid item xs={12} lg={2}>
          <FormGroup>
            <MuiCheckBox
              label={t("can_see_income")}
              name="see_income"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t("allow_status_change")}
              name="allow_status_change"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t("make_dimension")}
              name="make_dimension"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t("is_practitioner")}
              name="is_practitioner"
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <Grid item xs={12} lg={2}>
          <FormGroup>
            <MuiCheckBox
              label={t("allow_multiple_appointments")}
              name="allow_multiple_appointments"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t("is_pos")}
              name="is_pos"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t("inventory_request")}
              name="inventory_request"
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <BtnWrapper item xs={12}>
          <MuiSubmitBtn text={t("save")} />
        </BtnWrapper>
      </Grid>
    </>
  );
};

export default QuickSettings;
