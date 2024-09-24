import { Icon } from '@iconify/react';
import { Link as RouterLink } from 'react-router-dom';
import arrowIosBackFill from '@iconify/icons-eva/arrow-ios-back-fill';
// material
import { styled } from '@material-ui/core/styles';
import { Box, Button, Link, Container, Typography } from '@material-ui/core';
// layouts
// import LogoOnlyLayout from '../../layouts/LogoOnlyLayout';
// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';
// components
import Page from 'src/components/Page';
import { VerifyCodeForm } from './components/verify-code';
import AuthLayout from 'src/layouts/AuthLayout';
import { useDispatch } from 'react-redux';
import { patientResendLoginOtp } from './config/PatientAuthApi';

// ----------------------------------------------------------------------

const RootStyle = styled(Page)(({ theme }) => ({
  display: 'flex',
  minHeight: '100%',
  alignItems: 'center',
  padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

export default function PatientVerifyCode({ formik, stepOneFormik }) {
  const dispatch = useDispatch();
  return (
    <RootStyle title="Tabebek Patient | Verify ">
      <AuthLayout />

      <Container>
        <Box sx={{ maxWidth: 480, mx: 'auto' }}>
          <Button
            size="small"
            component={RouterLink}
            to={PATIENT_PATH_AUTH.login}
            startIcon={<Icon icon={arrowIosBackFill} width={20} height={20} />}
            sx={{ mb: 3 }}
          >
            Back
          </Button>

          <Typography variant="h3" paragraph>
            Please check your email!
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            We have emailed a 6-digit confirmation code to acb@domain, please enter the code in below box to verify your
            email.
          </Typography>

          <Box sx={{ mt: 5, mb: 3 }}>
            <VerifyCodeForm />
          </Box>

          <Typography variant="body2" align="center">
            Don’t have a code? &nbsp;
            <Link
              sx={{ cursor: 'pointer' }}
              variant="subtitle2"
              underline="none"
              onClick={async () => {
                dispatch(patientResendLoginOtp());
              }}
            >
              Resend code
            </Link>
          </Typography>
        </Box>
      </Container>
    </RootStyle>
  );
}
