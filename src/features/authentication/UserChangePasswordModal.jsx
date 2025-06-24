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
import { toast } from "react-toastify";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { ChangePassword } from "../header/config/HeaderApi";
import PasswordStrengthDropdown from "src/components/ui/PasswordStrengthDropdown";

const UserChangePasswordModal = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, register, watch } = useForm({
    defaultValues: {
      old_password: "",
      password: "",
      c_password: "",
    },
  });
  const [isPassword, setIsPassword] = useState(true);
  const [isOldPassword, setIsOldPassword] = useState(true);
  const [isConfirmPassword, setIsConfirmPassword] = useState(true);
  const [showPasswordHints, setShowPasswordHints] = useState(false);
  const [show, setShow] = useState(true);

  const checkPasswordStrength = (password) => {
    return {
      hasLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasSpecialChar: /[^A-Za-z0-9]/.test(password),
    };
  };

  const newPassword = watch("password");
  const passwordChecks = checkPasswordStrength(newPassword || "");
  const strength = Object.values(passwordChecks).filter(Boolean).length * 20;
  const isValidPassword = Object.values(passwordChecks).every(Boolean);

  const handleChangePassword = (data) => {    
    // if (!isValidPassword) {
    //   toast.warning("Password does not meet all requirements.")
    //   return;
    // }
    if (data.old_password === data.password) {
      toast.warning("This password was used recently and cannot be reused. Please choose a new password.");
      return;
    }
    const body = {
      old_password: data.old_password,
      new_password: data.password,
    };

    dispatch(ChangePassword(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // close();
          setShow(false)
        }
      });
  };

  console.log(watch(),"watch");
  
  
  return (
    <>
      <MuiDialog
        open={show}
        // close={() => setShow(false)}
        title={t("Password Reset Required")}
        size="xs"
      >
        <div style={{ marginBottom: '15px', color: '#555',  }}>
          Your current password has expired. Please create a new secure password to continue.
        </div>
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
            <PasswordStrengthDropdown 
              register={register} 
              watch={watch} 
              id={true} 
              // value={watch("password")} 
            />
            {/* <MuiTextField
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
              handleKeyDown={() => setShowPasswordHints(true)}
              handleBlur={() => setShowPasswordHints(false)}
            >
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setIsPassword(!isPassword)}
                edge="end"
              >
                {isPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </MuiTextField>
            {showPasswordHints && (
            <Grid item xs={12}>
              <div
                style={{
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: '#fafafa',
                }}
              >
                <div style={{ marginBottom: '8px', fontWeight: 500, fontSize:"14px" }}>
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
                <div style={{ fontWeight: 500, fontSize:"14px" }}>Password Requirements</div>
                <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: 8, fontSize:"14px" }}>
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
            )} */}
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
                  if (watch("password") !== val) {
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
          <Grid item xs={12}>
            <MuiSubmitBtn  marginLeft="0" variant="contained" width="100%" text={t("Change Password")} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default UserChangePasswordModal;
