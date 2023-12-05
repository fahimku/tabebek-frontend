import React, { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CopyRight from "./components/CopyRight";
import { orgLogo } from "../../constants/icons";
import { FormRightImage, FormWrapper, LinkWrapper } from "./styles";
import { UserRegister } from "./config/AuthApi";
import MuiTextField from "../../components/form/MuiTextField";
import { Divider, IconButton } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import MuiButton from "../../components/form/MuiButton";
import { useTranslation } from "react-i18next";
import MuiAutoComplete from "../../components/form/MuiAutoComplete";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { country_list } from "../../services/shared/SharedObjects";

const Register = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const [isPassword, setIsPassword] = useState(true);
  const [isConfirmPassword, setIsConfirmPassword] = useState(true);

  const handleRegister = (data) => {
    dispatch(UserRegister(data));
    reset();
  };

  const handlevlick = () => {
    reset();
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
        <FormWrapper>
          <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar>
          <Typography variant="h4">Register</Typography>
          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit((data) => handleRegister(data))}
            sx={{ mt: 5 }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="name"
                  label="Name"
                  control={control}
                  rules={{
                    required: "required",
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="company_name"
                  label="Organization Name"
                  control={control}
                  rules={{
                    required: "required",
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  label="Country"
                  name="country_id"
                  control={control}
                  list={country_list}
                  isOptionEqualToValue={(option, value) =>
                    option.label === value.label
                  }
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="phone"
                  label="Phone Number"
                  control={control}
                  rules={{
                    required: "required",
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiTextField
                  isRequired={true}
                  name="email"
                  label="Email"
                  control={control}
                  rules={{
                    required: "required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t("invalid_email"),
                    },
                  }}
                >
                  {/* <IconButton */}
                  {/* // onClick={() => setShowPassword(!showPassword)} */}
                  {/* edge="end"
                  >
                    <ScheduleSendIcon />
                  </IconButton> */}
                </MuiTextField>
              </Grid>
              {/* <Grid item xs={12} md={6}>
                <MuiTextField
                  name="code"
                  label="Enter Email code"
                  control={control}
                  rules={{
                    required: "required",
                  }}
                >
                  <IconButton
                    edge="end"
                  >
                    <TelegramIcon />
                  </IconButton>
                </MuiTextField>
              </Grid> */}
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="password"
                  label="Password"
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
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="c_password"
                  label="Confirm Password"
                  type={isConfirmPassword ? "password" : "text"}
                  control={control}
                  rules={{
                    required: "required",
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
            </Grid>
            <MuiButton type="submit" text="Register" width="100%" />
            <Divider>{t("or")}</Divider>
            <MuiButton text={t("continue_with_google")} width="100%" />
            {/* <MuiButton
              type="type"
              text="Update"
              width="100%"
              onClick={() => {
                setValue("email", "rizwanullah");
                setValue("password", "123");
              }}
            /> */}
            <LinkWrapper>
              Already have an account?
              <Link to="/auth/sign-in"> Sign in</Link>
            </LinkWrapper>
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
  );
};

export default Register;
