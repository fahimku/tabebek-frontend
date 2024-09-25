import { Form, FormikProvider } from 'formik';
import { useEffect, useRef, useState } from 'react';
// material
import { OutlinedInput, FormHelperText, Stack, Box, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { PatientForgotPassword, PatientNewFileRequest, patientResendLoginOtp } from '../../config/PatientAuthApi';
import { useDispatch } from 'react-redux';
import MuiInfoPopup from 'src/components/ui/MuiInfoPopup';

function maxLength(object) {
  if (object.target.value.length > object.target.maxLength) {
    return (object.target.value = object.target.value.slice(0, object.target.maxLength));
  }
}

export default function VerifyCodeForm({ open, setOpen, formik, setStep, type, stepOneFormik }) {
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false); // To manage loading state of the resend button

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => {
        setTimer((prevTime) => prevTime - 1); // Decrease the timer by 1 second
      }, 1000);

      return () => clearInterval(countdown); // Clear the interval on unmount
    } else {
      setCanResend(true); // Allow resending once the timer reaches 0
    }
  }, [timer]);

  const resendOtp = async () => {
    setIsResending(true); // Start loading state
    setTimer(30); // Reset timer to 30 seconds when the user resends OTP
    setCanResend(false); // Disable resend until the timer finishes

    if (type === 'Login') {
      dispatch(patientResendLoginOtp());
    } else if (type === 'Register') {
      dispatch(
        PatientNewFileRequest({
          government_id: stepOneFormik.values.governmentId,
          email: stepOneFormik.values.email,
          phone_number: stepOneFormik.values.phone_number,
          type: 'New File',
        })
      );
    } else if (type === 'Forgot') {
      PatientForgotPassword({
        user_id: stepOneFormik?.values?.emailOrGovId || '',
      })
        .unwrap()
        .then(({ data }) => {
          setIsResending(false);
          console.log('data-->', data); // Stop loading state once OTP is resent
          if (data.success && type === 'Forgot') {
            stepOneFormik.setFieldValue('key', data?.data?.userId);
          }
        });
    }
    setIsResending(false); // Start loading state
  };

  const { values, errors, isValid, touched, isSubmitting, handleSubmit, getFieldProps } = formik;

  // Handle focus shift to the next input field
  const handleInputChange = (e, index) => {
    maxLength(e);
    const { value } = e.target;

    if (value.length === 1 && index < inputRefs.current.length - 1) {
      return inputRefs.current[index + 1].focus();
    }

    if ((e.key === 'Backspace' || e.key === 'Delete') && value.length === 0 && index > 0) {
      // Focus the previous input field
      return inputRefs.current[index - 1].focus();
    }
  };

  return (
    <>
      <FormikProvider value={formik}>
        <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <Stack direction="row" spacing={2} justifyContent="flex-start">
            {Object.keys(values).map((item, index) => (
              <OutlinedInput
                key={item}
                size="small"
                {...getFieldProps(item)}
                type="number"
                placeholder="-"
                inputRef={(el) => (inputRefs.current[index] = el)} // Assign the ref to each input field
                // onInput={(e) => handleInputChange(e, index)} // Handle input changes
                onKeyDown={(e) => handleInputChange(e, index)} // Handle input changes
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

          <Box display={'flex'} justifyContent={'flex-end'}>
            <Box sx={{ m: 'auto', mt: 3 }}>
              <LoadingButton
                variant="text"
                loading={isResending} // Display the loading spinner when OTP is being resent
                disabled={!canResend || isResending} // Disable button while timer is running or loading
                onClick={canResend ? resendOtp : null}
              >
                {canResend ? 'Resend code' : `Resend code in ${timer}s`}
              </LoadingButton>
            </Box>
          </Box>
        </Form>
      </FormikProvider>
      {open && (
        <MuiInfoPopup
          open={open}
          close={() => {
            setOpen(false);
          }}
          title={'Submission Successful'}
          subTitle={'Your application has been successfully submitted. We will reach out to you shortly.'}
        />
      )}
    </>
  );
}
