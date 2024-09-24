import { Link as RouterLink, useLocation } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';

// material
import { Box, Card, Stack, Link, Container, Typography, Button, styled } from '@mui/material';
// routes
import { PATH_DASHBOARD, PATIENT_PATH_AUTH } from 'src/routes/paths';
// hooks
import useAuth from 'src/hooks/useAuth';
// layouts
import AuthLayout from 'src/layouts/AuthLayout';
// components
import Page from 'src/components/Page';
import { MHidden } from 'src/components/@material-extend';
import { LoginForm } from './components/login';
import { VerifyCodeForm } from './components/verify-code';
import { useState } from 'react';
import { patientLogin, patientVerifyLoginOtp } from './config/PatientAuthApi';
import { useDispatch } from 'react-redux';
// import AuthFirebaseSocials from 'src/features/authentication-new/AuthFirebaseSocial';

// ----------------------------------------------------------------------

const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

const SectionStyle = styled(Card)(({ theme }) => ({
  width: '100%',
  maxWidth: 464,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  margin: theme.spacing(2, 0, 2, 2),
}));

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 480,
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

export default function PatientLogin() {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();

  const stepOneFormik = useFormik({
    initialValues: {
      emailOrGovId: '',
      password: '',
      remember: true,
    },
    validationSchema: Yup.object().shape({
      emailOrGovId: Yup.string()
        .test('emailOrGovId', 'Enter a valid email or government ID', function (value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
          const govIdRegex = /^\d{6,}$/; // Government ID as a numeric value with at least 6 digits
          // Check if it's either a valid email or a valid government ID
          return emailRegex.test(value) || govIdRegex.test(value);
        })
        .required('This field is required'), // Ensure the field is not empty
      password: Yup.string().required('Password is required'),
      remember: Yup.boolean(),
    }),
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      const obj = {
        user_id: values.emailOrGovId || '',
        password: values.password || '',
        login_type: 'Web',
        device_key: '',
      };
      setStep((o) => o + 1);
      return;
      dispatch(PatientLogin(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setStep((o) => o + 1);
            // resetForm();
          }
        });
    },
  });

  const stepTwoFormik = useFormik({
    initialValues: {
      code1: '',
      code2: '',
      code3: '',
      code4: '',
    },
    validationSchema: Yup.object().shape({
      code1: Yup.string()
        .matches(/^[0-9]$/, 'Only one digit is allowed') // Ensures a single digit
        .required('Code is required'),
      code2: Yup.string()
        .matches(/^[0-9]$/, 'Only one digit is allowed')
        .required('Code is required'),
      code3: Yup.string()
        .matches(/^[0-9]$/, 'Only one digit is allowed')
        .required('Code is required'),
      code4: Yup.string()
        .matches(/^[0-9]$/, 'Only one digit is allowed')
        .required('Code is required'),
    }),

    onSubmit: async (values, { resetForm }) => {
      dispatch(
        patientVerifyLoginOtp({
          verification_code: Object.values(values).join(''),
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            console.log('hello');
            // resetForm();
            navigate('/patient-portal/app');
          }
        });
    },
  });

  const mainArr = [
    {
      title: 'Sign in to Tabebek',
      subTitle: 'Enter your details below.',
      component: (props) => <LoginForm {...props} formik={stepOneFormik} />,
    },
    {
      title: 'Please check your email!',
      subTitle:
        'We have emailed a 6-digit confirmation code to acb@domain, please enter the code in below box to verify your email.',

      component: (props) => (
        <VerifyCodeForm
          {...props}
          type={'Login'}
          stepOneFormik={stepOneFormik}
          setStep={setStep}
          formik={stepTwoFormik}
        />
      ),
    },
  ];

  return (
    <RootStyle title="Tabebek Patient | Login">
      <AuthLayout>
        Don’t have an account? &nbsp;
        <Link underline="none" variant="subtitle2" component={RouterLink} to={PATIENT_PATH_AUTH.register}>
          Get started
        </Link>
      </AuthLayout>

      <MHidden width="mdDown">
        <SectionStyle>
          <Typography variant="h3" sx={{ px: 5, mt: 10, mb: 5 }}>
            Hi, Welcome Back
          </Typography>
          <img src="/assets/illustrations/illustration_login.jpeg" alt="login" />
        </SectionStyle>
      </MHidden>

      <Container maxWidth="sm">
        <ContentStyle>
          {/* <Stack direction="row" alignItems="center" sx={{ mb: 5 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" gutterBottom>
                Sign in to Tabebek
              </Typography>
              <Typography sx={{ color: 'text.secondary' }}>Enter your details below.</Typography>
            </Box>
          </Stack> */}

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

          <MHidden width="smUp">
            <Typography variant="body2" align="center" sx={{ mt: 3 }}>
              Don’t have an account?&nbsp;
              <Link variant="subtitle2" component={RouterLink} to={PATIENT_PATH_AUTH.register}>
                Get started
              </Link>
            </Typography>
          </MHidden>
        </ContentStyle>
      </Container>
    </RootStyle>
  );
}
