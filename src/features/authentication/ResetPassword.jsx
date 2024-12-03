import React, { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CopyRight from "./components/CopyRight";
import { orgLogo } from "../../constants/icons";
import {
  FormRightImage,
  FormWrapper,
} from "./styles";
import MuiTextField from "../../components/form/MuiTextField";
import { useForm } from "react-hook-form";
import MuiButton from "../../components/form/MuiButton";
import { Container, styled } from "@mui/material";
import Page from "src/components/Page";
import AdminAuthLayout from "./AdminAuthLayout";
const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 400,
  width: "100%",
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

const ResetPassword = () => {
  const { handleSubmit, control, reset, setValue } = useForm();

  const handleSubmit1 = (data) => {
    console.log(data);
    reset();
  };

  return (
    <>
      <RootStyle title="Tabebek | Reset Password">
        <AdminAuthLayout />
        <Grid container component="main" sx={{ height: "100vh" }}>
          <Grid item xs={12} sm={12} md={6} >
            <Container maxWidth="sm">
              <ContentStyle>
                <Typography variant="h3" sx={{ mb: 4 }} >Reset Password</Typography>
                <Box
                  component="form"
                  noValidate
                  onSubmit={handleSubmit((data) => handleSubmit1(data))}
                  sx={{ mt: 1 }}
                >
                  <MuiTextField
                    margin="normal"
                    name="email"
                    label="Enter Code"
                    control={control}
                    rules={{
                      required: "email required",
                    }}
                  />
                  <MuiButton type="type" text="Submit" width="100%" />
                  <CopyRight sx={{ mt: 5 }} />
                </Box>
              </ContentStyle>
            </Container>
          </Grid>
          <FormRightImage
            item
            xs={false}
            sm={false}
            md={6}
            bgimg="url(https://source.unsplash.com/random)"
          />
        </Grid>
      </RootStyle>
    </>
  );
};

export default ResetPassword;
