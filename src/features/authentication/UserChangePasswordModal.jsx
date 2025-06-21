import { Grid } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import MuiDialog from "../../components/form/MuiDialog";
import MuiSubmitBtn from "../../components/form/MuiSubmitBtn";
import MuiTextField from "../../components/form/MuiTextField";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useDispatch } from "react-redux";
// import { ChangePassword } from "../config/HeaderApi";

const UserChangePasswordModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      old_password: "",
      new_password: "",
      c_password: "",
    },
  });
  const [isPassword, setIsPassword] = useState(true);
  const [isOldPassword, setIsOldPassword] = useState(true);
  const [isConfirmPassword, setIsConfirmPassword] = useState(true);
  const [show, setShow] = useState(true);

  const handleChangePassword = (data) => {
    console.log(data);
    const body = {
      old_password: data.old_password,
      new_password: data.new_password,
    };
    // dispatch(ChangePassword(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       // close();
    //       setShow(false)
    //     }
    //   });
  };

  console.log(show,"show");
  

  return (
    <>
      <MuiDialog
        open={show}
        close={() => setShow(false)}
        title={t("Change Password")}
        size="xs"
      >
        <Grid
          container
          spacing={2}
          marginTop={0}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleChangePassword(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              name="old_password"
              label="Old Password"
              type={isOldPassword ? "password" : "text"}
              control={control}
              rules={{
                required: "required",
                // validate: (val) => {
                //   if (watch("c_password") !== val) {
                //     return t("password_not_match");
                //   }
                // },
              }}
            >
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setIsOldPassword(!isOldPassword)}
                edge="end"
              >
                {isOldPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </MuiTextField>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="new_password"
              label="New Password"
              type={isPassword ? "password" : "text"}
              control={control}
              rules={{
                required: "required",
                validate: (val) => {
                  if (watch("c_password") !== val) {
                    return t("password_not_match");
                  }
                },
              }}
            >
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setIsPassword(!isPassword)}
                edge="end"
              >
                {isPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </MuiTextField>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="c_password"
              label="Confirm Password"
              type={isConfirmPassword ? "password" : "text"}
              control={control}
              rules={{
                required: "required",
                validate: (val) => {
                  if (watch("new_password") !== val) {
                    return t("password_not_match");
                  }
                },
              }}
            >
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setIsConfirmPassword(!isConfirmPassword)}
                edge="end"
              >
                {isConfirmPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </MuiTextField>
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn text={t("submit")} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default UserChangePasswordModal;
