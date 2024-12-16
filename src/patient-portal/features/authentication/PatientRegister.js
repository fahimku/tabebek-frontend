import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
// material
import { styled } from '@material-ui/core/styles';
import { Box, Card, Link, Container, Typography } from '@material-ui/core';

// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';
// layouts
import PatientAuthLayout from './PatientAuthLayout';
// components
import Page from 'src/components/Page';

import { RegisterForm } from './components/register';

import { PatientNewFileRequest, VerifyFileRequest } from './config/PatientAuthApi';
import moment from 'moment';
import { VerifyCodeForm } from './components/verify-code';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { Grid } from '@mui/material';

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
  maxWidth: 400,
  margin: 'auto',
  display: 'flex',
  // minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

export default function PatientRegister() {
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const { deviceKey } = useSelector((state) => state.AuthSlice);

  const [open, setOpen] = useState(false);

  const RegisterSchema = Yup.object().shape({
    full_name: Yup.string().required('Full Name is required'),
    id_type: Yup.string()
      .required('ID type is required')
      .oneOf(['Iqama', 'PassPort', 'Other Id', 'ID'], 'Invalid ID type'), // Ensure valid ID type values
    governmentId: Yup.string()
      .required('Government ID is required')
      .test(
        'government-id-validation',
        'Government ID must start with 2 for iqama, 1 for ID, or be free for other types',
        function (value) {
          const { id_type } = this.parent; // Access the `id_type` field from the parent object
          if (id_type === 'Iqama') {
            return /^2/.test(value); // Must start with 2 for iqama
          } else if (id_type === 'ID') {
            return /^1/.test(value); // Must start with 1 for ID
          }
          return true; // No restriction for other types
        }
      ),

    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    hospital: Yup.object().required('Hospital selection is required'),
    nationality: Yup.object().required('Country is required'),

    dob: Yup.date().max(moment(), 'Date of birth cannot be in the future').required('Date of birth is required'),
    phone_number: Yup.string()
      .required('Phone number is required')
      .test('len', 'Phone number is invalid', (value) => {
        if (!value) return false;

        const parts = value.split(' ');
        const digitsOnly = parts.length > 1 ? parts.filter((v, i) => i !== 0).toString() : value;

        const digitsCount = digitsOnly.replace(/\D/g, '').length;

        // return digitsCount >= 9 && digitsCount <= 13;
        return digitsCount === 9;
      }),
  });

  const stepOneFormik = useFormik({
    initialValues: {
      full_name: '',
      phone_number: '',
      hospital: null,
      governmentId: '',
      email: '',
      nationality: null,
      maritalStatus: '',
      religion: '',
      dob: '',
      id_type: '',
    },

    validationSchema: RegisterSchema,
    onSubmit: async ({ full_name, governmentId: government_id, email, phone_number }, { resetForm }) => {
      dispatch(
        PatientNewFileRequest({
          phone_number,
          name: full_name,
          email,
          government_id,
          type: 'New File',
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
      const {
        phone_number,
        hospital: hospital_id,
        governmentId: government_id,
        email,
        full_name,
        nationality,
        maritalStatus: marital_status,
        id_type,
        religion,
        dob,
      } = stepOneFormik.values;

      const obj = {
        government_id,
        email,
        id_type,
        name: full_name,
        phone_number,
        nationality: nationality.value === '191' ? 'Saudi' : 'Non Saudi',
        type: 'New File',
        hospital_id: hospital_id.id || '',
        dob: moment(dob).format('DD-MM-YYYY'),
        marital_status,
        religion,
        register_type: 'Web',
        device_key: deviceKey,
        otp: Object.values(values).join(''),
      };

      dispatch(VerifyFileRequest(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setOpen(true);
            resetForm();
          }
        });
    },
  });

  const mainArr = [
    {
      title: 'Sign up for Tabebek.',
      subTitle: 'Let’s get you signed up!',
      component: (props) => <RegisterForm {...props} formik={stepOneFormik} />,
    },
    {
      title: 'Please check your email!',
      subTitle: `We have emailed a 4-digit confirmation code to ${stepOneFormik.values.email || 'acb@domain'} , please enter the code in below box to verify your email.`,

      component: (props) => (
        <VerifyCodeForm
          {...props}
          open={open}
          setOpen={setOpen}
          type={'Register'}
          stepOneFormik={stepOneFormik}
          setStep={setStep}
          formik={stepTwoFormik}
        />
      ),
    },
  ];
  return (
    <RootStyle title="Tabebek Patient | Register">
      <PatientAuthLayout />

      <Grid container spacing={0}>
        {/* Left Section */}
        <Grid item xs={12} md={6} sx={{ overflowY: 'auto' }}>
          <Container>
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

              <Typography variant="subtitle2" sx={{ mt: 3, textAlign: 'center' }}>
                Already have an account?&nbsp;
                <Link to={PATIENT_PATH_AUTH.login} component={RouterLink}>
                  Login
                </Link>
              </Typography>
            </ContentStyle>
          </Container>
        </Grid>

        {/* Right Section */}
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
