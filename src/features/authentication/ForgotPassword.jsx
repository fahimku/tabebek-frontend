import React, { useState } from 'react';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CopyRight from './components/CopyRight';
import { orgLogo } from '../../constants/icons';
import { FormRightImage, FormWrapper, MainLogo } from './styles';
import MuiTextField from '../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from '../../components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { ForgotPasswordApi } from './config/AuthApi';
import { useNavigate } from 'react-router-dom';
import SideImage from '../../assets/images/reset_password.svg';
import { Button, Container, styled } from '@mui/material';
import Page from 'src/components/Page';
import AdminAuthLayout from './AdminAuthLayout';
import { RouterLink } from 'src/routes/components';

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

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue } = useForm();
  const [showPassword, setShowPassword] = useState(true);

  const handleSendCode = (data) => {
    const mail = data?.email;
    dispatch(ForgotPasswordApi(data))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate(`/auth/change-password-with-otp/${mail}`);
        }
      });
  };

  return (
    <RootStyle title="Tabebek | Forgot Password">
      <AdminAuthLayout />
      <Grid container component="main" sx={{ height: '100vh' }}>
        <Grid item xs={12} md={6} >
          <Container maxWidth="sm">
            <ContentStyle>
              {/* <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar> */}
              <Typography variant="h3" paragraph>
                Forgot Password?
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                Please enter your email or government ID to receive a an OTP for reset you password.
              </Typography>
              <Box
                component="form"
                noValidate
                onSubmit={handleSubmit((data) => handleSendCode(data))}
              // sx={{
              //   marginTop: '1rem',
              //   marginBottom: '1rem',
              //   width: '50%',
              // }}
              >
                <Box sx={{ mb: 2 }}>
                  <MuiTextField
                    margin="normal"
                    name="email"
                    label="Email"
                    control={control}
                    rules={{
                      required: 'email required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email',
                      },
                    }}
                  />
                </Box>
                <MuiSubmitBtn text="Reset Password" variant='contained' width="100%" marginLeft="0" />
                <Button fullWidth size="large" component={RouterLink} to={"/"} sx={{ mt: 1 }}>
                  Back
                </Button>
                {/* <CopyRight /> */}
              </Box>
            </ContentStyle>
          </Container>
        </Grid>
        <FormRightImage
          item
          xs={false}
          sm={false}
          md={6}
          bgimg={SideImage}
        //  bgimg="url(https://source.unsplash.com/random)"
        />
      </Grid>
    </RootStyle>
  );
};

export default ForgotPassword;
