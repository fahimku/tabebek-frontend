import { Grid } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import MuiDialog from "../../components/form/MuiDialog";
import MuiSubmitBtn from "../../components/form/MuiSubmitBtn";
import MuiTextField from "../../components/form/MuiTextField";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { ChangePassword, GetLogedinBusinessUnits } from "../header/config/HeaderApi";
import { handleSelectedBU } from "../business-unit/Users/config/UsersSlice";
import { RoleHasPermission } from "./config/AuthApi";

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
  const { userData } = useSelector((state) => state.AuthSlice);

  const checkPasswordStrength = (password) => {
    return {
      hasLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasSpecialChar: /[^A-Za-z0-9]/.test(password),
    };
  };

  const newPassword = watch("new_password");
  const passwordChecks = checkPasswordStrength(newPassword || "");
  const strength = Object.values(passwordChecks).filter(Boolean).length * 20;
  const isValidPassword = Object.values(passwordChecks).every(Boolean);

  

  const handleChangePassword = (data) => {
    console.log(data,"data");
      if (!isValidPassword) {
      toast.warning("Password does not meet all requirements.")
      return;
    }
    const body = {
      old_password: data.old_password,
      new_password: data.new_password,
    };
    dispatch(ChangePassword(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // close();
          setShow(false)
          // dispatch(GetLogedinBusinessUnits(userData?.id))
          //   .unwrap()
          //   .then(({ data: { data } }) => {
          //     dispatch(
          //       handleSelectedBU({
          //         check: 'search',
          //         value: data ? data[0]?.name : "",
          //       })
          //     );
          //     dispatch(RoleHasPermission())
          //       .unwrap()
          //       .then(({ data: { data } }) => {
          //         // permissions = data;
          //         // setAuth({permissions, accessToken});
          //         // reset();
          //       });
          //   });
          // window.location.reload();
        }
      });
  };

  console.log(show,"show");
  
  return (
    <>
      <MuiDialog
        open={show}
        // close={() => setShow(false)}
        title={t("Password expired. Please reset")}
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
                required: "Field is required",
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
                required: "Field is required",
                // validate: (val) => {
                //   if (watch("c_password") !== val) {
                //     return t("password_not_match");
                //   }
                // },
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
            <Grid item xs={12}>
              <div
                style={{
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: '#fafafa',
                }}
              >
                <div style={{ marginBottom: '8px', fontWeight: 500 }}>
                  Strength: {strength}%
                  <div style={{ width: '100%', height: 6, background: '#ddd', borderRadius: 4, marginTop: 4 }}>
                    <div
                      style={{
                        width: `${strength}%`,
                        height: '100%',
                        background: strength < 60 ? 'red' : strength < 80 ? 'orange' : 'green',
                        borderRadius: 4,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
                <div style={{ fontWeight: 500 }}>Password Requirements</div>
                <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: 8 }}>
                  <li style={{ display: 'flex', alignItems: 'center', color: passwordChecks.hasLength ? 'green' : 'red' }}>
                    {passwordChecks.hasLength ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />} &nbsp; At least 8 characters
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', color: passwordChecks.hasNumber ? 'green' : 'red' }}>
                    {passwordChecks.hasNumber ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />} &nbsp; At least 1 number
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', color: passwordChecks.hasUppercase ? 'green' : 'red' }}>
                    {passwordChecks.hasUppercase ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />} &nbsp; At least 1 uppercase letter
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', color: passwordChecks.hasLowercase ? 'green' : 'red' }}>
                    {passwordChecks.hasLowercase ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />} &nbsp; At least 1 lowercase letter
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', color: passwordChecks.hasSpecialChar ? 'green' : 'red' }}>
                    {passwordChecks.hasSpecialChar ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />} &nbsp; At least 1 special character
                  </li>
                </ul>
              </div>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="c_password"
              label="Confirm Password"
              type={isConfirmPassword ? "password" : "text"}
              control={control}
              rules={{
                required: "Field is required",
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
