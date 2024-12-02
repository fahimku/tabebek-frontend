import { Avatar, Box, Container, Grid, Paper, styled, Typography } from "@mui/material";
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
import Page from "src/components/Page";
import SideImage from '../../../assets/images/reset_password.svg';
import BhcfmsImage from '../../../assets/images/bhcfms-logo.png';
import BellaImage from '../../../assets/images/bella-logo.png';
import MoveImage from '../../../assets/images/move-logo.png';
import AocImage from '../../../assets/images/aoc-logo.png';
import SowtImage from '../../../assets/images/sowt-logo.png';
import EarthyImage from '../../../assets/images/earthy-logo.png';
import AdminAuthLayout from "../AdminAuthLayout";
// import { ChangePassword } from "../config/HeaderApi";

const getSideImage = () => {
  const location = window.location.origin;
  var imgSource = SideImage;
  if (location === 'https://bhcfms.tabebek.com') {
    imgSource = BhcfmsImage;
  } else if (location === 'https://bellapt.tabebek.com') {
    imgSource = BellaImage;
  } else if (location === 'https://move.tabebek.com') {
    imgSource = MoveImage;
  } else if (location === 'https://aoc.tabebek.com') {
    imgSource = AocImage;
  } else if (location === 'https://sowt.tabebek.com') {
    imgSource = SowtImage;
  } else if (location === 'https://earthy.tabebek.com') {
    imgSource = EarthyImage;
  } else {
    imgSource = SideImage;
  }
  return { imgSource };
};

const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 375,
  width: "100%",
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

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
      <RootStyle title="Tabebek | Change Password " >
        <AdminAuthLayout />
        <Grid container component="main" sx={{ height: "100vh" }}>
          <Grid item xs={12} md={6} >
            <Container maxWidth="sm" >
              <ContentStyle>
                {/* <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar> */}
                <Typography variant="h3" paragraph>
                  Reset Password?
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                  Please fill all fields to change your password
                </Typography>
                <Box
                  component="form"
                  noValidate
                  onSubmit={handleSubmit((data) => handleChangePassword(data))}
                  sx={{
                    marginTop: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Box sx={{ mb: 2 }}>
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
                  </Box>
                  <MuiSubmitBtn
                    text="Change Password"
                    width="100%"
                    marginLeft="0"
                    variant="contained"
                  />
                  {/* <CopyRight sx={{ mt: 2 }} /> */}
                </Box>
              </ContentStyle>
            </Container>
          </Grid>
          <FormRightImage
            item
            xs={false}
            sm={false}
            md={6}
            bgimg={getSideImage()?.imgSource}
          />
        </Grid>
      </RootStyle>
    </>
  );
};

export default ChangePasswordWithOtp;
