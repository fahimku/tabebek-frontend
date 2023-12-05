import { Avatar, Box, Grid, Paper, Typography } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../components/form/MuiTextField";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useDispatch } from "react-redux";
import { FormRightImage, FormWrapper } from "../styles";
import { orgLogo } from "../../../constants/icons";
import CopyRight from "./CopyRight";
import { ResetPasswordApi } from "../config/AuthApi";
import { useNavigate, useParams } from "react-router-dom";
// import { ChangePassword } from "../config/HeaderApi";

const ChangePasswordWithOtp = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      otp: "",
      new_password: "",
      c_password: "",
    },
  });
  const [isPassword, setIsPassword] = useState(true);
  const [isConfirmPassword, setIsConfirmPassword] = useState(true);

  const handleChangePassword = (data) => {
    const body = {
      email: id,
      otp: data.otp,
      password: data.new_password,
    };
    dispatch(ResetPasswordApi(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate("/auth/sign-in");
        }
      });
  };

  return (
    <>
      <Grid container component="main" sx={{ height: "100vh" }}>
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <FormWrapper>
            <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar>
            <Typography variant="h5">Forgot Password</Typography>
            <Box
              component="form"
              noValidate
              onSubmit={handleSubmit((data) => handleChangePassword(data))}
              sx={{
                marginTop: "1rem",
                marginBottom: "1rem",
              }}
            >
              <MuiTextField
                margin="normal"
                name="otp"
                label="Enter otp"
                type="number"
                control={control}
                rules={{
                  required: "required",
                }}
              ></MuiTextField>
              <MuiTextField
                margin="normal"
                name="new_password"
                label="new Password"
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

              <MuiTextField
                margin="normal"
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
              <MuiSubmitBtn
                text="Change Password"
                width="100%"
                marginLeft="0"
              />
              <CopyRight sx={{ mt: 2 }} />
            </Box>
          </FormWrapper>
        </Grid>
        <FormRightImage
          item
          xs={false}
          sm={4}
          md={7}
          bgimg="url(https://source.unsplash.com/random)"
        />
      </Grid>
    </>
  );
};

export default ChangePasswordWithOtp;
