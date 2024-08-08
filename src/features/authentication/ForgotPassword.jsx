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
import SideImage from '../../assets/images/tabebek-logo.png';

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
    <Grid container component="main" sx={{ height: '100vh' }}>
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
        <FormWrapper>
          <MainLogo src={orgLogo} />
          {/* <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar> */}
          <Typography variant="h4">Forgot Password</Typography>
          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit((data) => handleSendCode(data))}sx={{ mt: 1 }}
            // sx={{
            //   marginTop: '1rem',
            //   marginBottom: '1rem',
            //   width: '50%',
            // }}
          >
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
            <MuiSubmitBtn text="Send Code" width="100%" marginLeft="0" />
            <CopyRight />
          </Box>
        </FormWrapper>
      </Grid>
      <FormRightImage
        item
        xs={false}
        sm={4}
        md={7}
        bgimg={SideImage}
        //  bgimg="url(https://source.unsplash.com/random)"
      />
    </Grid>
  );
};

export default ForgotPassword;
