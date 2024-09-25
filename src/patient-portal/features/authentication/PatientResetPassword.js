import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
// material
import { styled } from '@material-ui/core/styles';
import { Box, Button, Container, Typography } from '@material-ui/core';
// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';
// components
import Page from 'src/components/Page';
import { ResetPasswordForm } from './components/reset-password';
import AuthLayout from 'src/layouts/AuthLayout';
import { useDispatch } from 'react-redux';
import { VerifyCodeForm } from './components/verify-code';
import SetNewPassword from './components/reset-password/SetNewPassword';
import {
  PatientForgotPassword,
  ResetForgotPassword,
  VerifyFileRequest,
  VerifyForgotPasswordOtp,
} from './config/PatientAuthApi';

const RootStyle = styled(Page)(({ theme }) => ({
  display: 'flex',
  minHeight: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

export default function PatientResetPassword() {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const stepOneFormik = useFormik({
    initialValues: {
      emailOrGovId: '',
      key: '',
    },

    validationSchema: Yup.object().shape({
      emailOrGovId: Yup.string()
        .test('emailOrGovId', 'Enter a valid email or government ID', function (value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
          const govIdRegex = /^\d{6,}$/; // Government ID as a numeric value with at least 6 digits
          // Check if it's either a valid email or a valid government ID
          return emailRegex.test(value) || govIdRegex.test(value);
        })
        .required('This field is required'),
    }),
    onSubmit: async (values, { setFieldValue }) => {
      // return;
      dispatch(
        PatientForgotPassword({
          user_id: values?.emailOrGovId || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            console.log('data?.data?.userId', data?.data?.userId);
            setFieldValue('key', data?.data?.userId);
            setStep((o) => o + 1);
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

    onSubmit: async (values) => {
      dispatch(
        VerifyForgotPasswordOtp({
          key: stepOneFormik.values.key || '',
          otp: Object.values(values).join(''),
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            stepOneFormik.setFieldValue('key', data?.data?.userId || '');
            setStep((o) => o + 1);
          }
        });
    },
  });

  const stepThreeFormik = useFormik({
    initialValues: { password: '', confirmPassword: '' },
    validationSchema: Yup.object().shape({
      password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .matches(/[a-zA-Z]/, 'Password must contain at least one letter')
        .matches(/[0-9]/, 'Password must contain at least one number')
        .matches(/[@$!%*?&]/, 'Password must contain at least one special character')
        .required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
    }),

    onSubmit: async (values) => {
      dispatch(
        ResetForgotPassword({
          key: stepOneFormik.values.key || '',
          password: values?.password || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            console.log('come hjere and done')
          }
        });
    },
  });

  const mainArr = [
    {
      title: 'Forgot Password?',
      subTitle: 'Please enter your email or government ID to receive a an OTP for reset you password.',
      component: (props) => <ResetPasswordForm {...props} formik={stepOneFormik} />,
    },
    {
      title: 'Please check your email!',
      subTitle:
        'We have emailed a 6-digit confirmation code to acb@domain, please enter the code in below box to verify your email.',

      component: (props) => (
        <VerifyCodeForm
          {...props}
          setOpen={setOpen}
          type={'Forgot'}
          stepOneFormik={stepOneFormik}
          formik={stepTwoFormik}
        />
      ),
    },
    {
      title: " Let's Set a New Password!",
      subTitle: 'Please create a new password that you will remember.',
      component: (props) => <SetNewPassword {...props} formik={stepThreeFormik} />,
    },
  ];

  return (
    <RootStyle title="Tabebek Patient | Reset Password">
      <AuthLayout />

      <Container>
        <Box sx={{ maxWidth: 480, mx: 'auto' }}>
          {mainArr.map(({ component, subTitle, title }, index) => {
            return index === step ? (
              <>
                <Typography variant="h3" paragraph>
                  {title || ''}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 5 }}>{subTitle || ''}</Typography>
                {component()}
              </>
            ) : (
              <></>
            );
          })}

          <Button fullWidth size="large" component={RouterLink} to={PATIENT_PATH_AUTH.login} sx={{ mt: 1 }}>
            Back
          </Button>
        </Box>
      </Container>
    </RootStyle>
  );
}
