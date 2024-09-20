import * as Yup from 'yup';

import { useNavigate } from 'react-router-dom';
import { Form, FormikProvider, useFormik } from 'formik';
import { useRef } from 'react';
// material
import { OutlinedInput, FormHelperText, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
// routes
import { PATH_DASHBOARD } from 'src/routes/paths';
import { patientVerifyLoginOtp } from '../../config/PatientAuthApi';
import { useDispatch } from 'react-redux';

// eslint-disable-next-line consistent-return
function maxLength(object) {
  if (object.target.value.length > object.target.maxLength) {
    return (object.target.value = object.target.value.slice(0, object.target.maxLength));
  }
}

export default function VerifyCodeForm() {
  // const navigate = useNavigate();
  const inputRefs = useRef([]);
  const dispatch = useDispatch();

  // Define refs for the input fields

  const formik = useFormik({
    initialValues: {
      code1: '',
      code2: '',
      code3: '',
      code4: '',
    },
    validationSchema: Yup.object().shape({
      code1: Yup.number().required('Code is required'),
      code2: Yup.number().required('Code is required'),
      code3: Yup.number().required('Code is required'),
      code4: Yup.number().required('Code is required'),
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
            resetForm();
            navigate(PATH_DASHBOARD.root);
          }
        });
    },
  });

  const { values, errors, isValid, touched, isSubmitting, handleSubmit, getFieldProps } = formik;

  // Handle focus shift to the next input field
  const handleInputChange = (e, index) => {
    maxLength(e); // limit input to one character
    const { value } = e.target;

    // Automatically focus the next input field if current field is filled
    if (value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  return (
    <FormikProvider value={formik}>
      <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Stack direction="row" spacing={2} justifyContent="center">
          {Object.keys(values).map((item, index) => (
            <OutlinedInput
              key={item}
              size="small"
              {...getFieldProps(item)}
              type="number"
              placeholder="-"
              inputRef={(el) => (inputRefs.current[index] = el)} // Assign the ref to each input field
              onInput={(e) => handleInputChange(e, index)} // Handle input changes
              error={Boolean(touched[item] && errors[item])}
              inputProps={{
                maxLength: 1,
                sx: {
                  p: 0,
                  textAlign: 'center',
                  width: { xs: 36, sm: 45 },
                  height: { xs: 36, sm: 45 },
                },
              }}
            />
          ))}
        </Stack>

        <FormHelperText error={!isValid} style={{ textAlign: 'right' }}>
          {!isValid && 'Code is required'}
        </FormHelperText>

        <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting} sx={{ mt: 3 }}>
          Verify
        </LoadingButton>
      </Form>
    </FormikProvider>
  );
}
