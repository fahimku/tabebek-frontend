import { Link as RouterLink, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';
// material
import { Box, Link, Container, Typography, styled, Grid } from '@mui/material';
// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';

// layouts
import PatientAuthLayout from './PatientAuthLayout';

// components
import Page from 'src/components/Page';

import { useState } from 'react';
import { PatientLoginApi } from './config/PatientAuthApi';
import { useDispatch } from 'react-redux';

import { useSelector } from 'react-redux';
import PasswordForm from './components/password/PasswordForm';

// ----------------------------------------------------------------------

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 400,
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));
export default function PatientPassword() {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();

  const { deviceKey } = useSelector((state) => state.AuthSlice);

  const stepOneFormik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object().shape({
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters long')
        .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
        .matches(/\d/, 'Password must contain at least one number')
        .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
      confirmPassword: Yup.string()
        .required('Confirm Password is required')
        .oneOf([Yup.ref('password'), null], 'Passwords must match'),
    }),
    onSubmit: async (values) => {
      dispatch(
        PatientLoginApi({
          password: values.password || '',
          login_type: 'Web',
          device_key: deviceKey,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setStep((o) => o + 1);
          }
        });
    },
  });

  const mainArr = [
    {
      title: 'Password for your Account',
      subTitle: 'Enter your details below.',
      component: (props) => <PasswordForm {...props} formik={stepOneFormik} />,
    },
  ];

  return (
    <RootStyle title="Tabebek Patient | Login">
      <PatientAuthLayout />
      <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
        <Grid item xs={12} md={6}>
          <Container maxWidth="sm">
            <ContentStyle>
              {mainArr.map(({ title, subTitle, component }, index) => {
                return index === step ? (
                  <>
                    <Box sx={{ mb: 5, display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h4" gutterBottom>
                          {title}
                        </Typography>
                        <Typography sx={{ color: 'text.secondary' }}>{subTitle}</Typography>
                      </Box>
                    </Box>
                    {component({ setStep, step })}
                  </>
                ) : (
                  <></>
                );
              })}

              <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                Don’t have an account?&nbsp;
                <Link variant="subtitle2" component={RouterLink} to={PATIENT_PATH_AUTH.register}>
                  Get started
                </Link>
              </Typography>
              {/* </MHidden> */}
            </ContentStyle>
          </Container>
        </Grid>
        <Grid
          item
          xs={0}
          md={6}
          sx={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '50%',
            height: '100vh',
            display: { xs: 'none', md: 'block' },
          }}
        >
          <img
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            src="/assets/illustrations/illustration_login.jpeg"
            alt="login"
          />
        </Grid>
      </Grid>
    </RootStyle>
  );
}
