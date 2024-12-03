import { Form, FormikProvider } from 'formik';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// material
import { OutlinedInput, FormHelperText, Stack, Box } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { PatientForgotPassword, PatientNewFileRequest, patientResendLoginOtp } from '../../config/PatientAuthApi';
import { useDispatch } from 'react-redux';
import MuiInfoPopup from 'src/components/ui/MuiInfoPopup';

export default function VerifyCodeForm({ open, setOpen, formik, type, stepOneFormik }) {
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const navigate = useNavigate();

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
    const { value } = e.target;

    // Restrict input to digits only
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'];
    const isDigit = /^[0-9]$/.test(e.key);

    if (!isDigit && !allowedKeys.includes(e.key)) {
      e.preventDefault(); // Prevent non-numeric input
      return;
    }

    // Move to next input field if one digit is entered
    if (isDigit && value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }

    // Move to the previous input field on Backspace or Delete if field is empty
    if ((e.key === 'Backspace' || e.key === 'Delete') && value.length === 0 && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Handle form submission on Enter key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission from regular Enter behavior
      handleSubmit(); // Trigger form submission
    }
  };

  return (
    <>
      <FormikProvider value={formik}>
        <Form autoComplete="off" noValidate onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
          <Stack direction="row" spacing={4} justifyContent="flex-start">
            {Object.keys(values).map((item, index) => (
              <OutlinedInput
                key={item}
                size="small"
                {...getFieldProps(item)}
                type="text"
                sx={{
                  fieldset: {
                    background: 'rgba(219, 219, 219, 0.4)',
                    color: 'red !important',
                    borderColor: inputRefs.current[index]?.value ? 'green !important' : '#DFE3E8 !important',
                  },
                  input: {
                    color: '#000 !important',
                  },
                }}
                placeholder="-"
                inputRef={(el) => (inputRefs.current[index] = el)}
                onKeyDown={(e) => handleInputChange(e, index)}
                error={Boolean(touched[item] && errors[item])}
                inputProps={{
                  maxLength: 1,
                  sx: {
                    p: 0,
                    textAlign: 'center',
                    width: { xs: 60, sm: 75 },
                    height: { xs: 60, sm: 70 },
                    fontSize: '1.5rem',
                  },
                }}
              />
            ))}
          </Stack>

          <FormHelperText error={!isValid}>{!isValid && 'Code is required'}</FormHelperText>
          <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting} sx={{ mt: 3 }}>
            Verify
          </LoadingButton>

          <Box display={'flex'} justifyContent={'flex-end'}>
            <Box sx={{ m: 'auto', mt: 3 }}>
              <LoadingButton
                variant="text"
                loading={isResending}
                disabled={!canResend || isResending}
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
            navigate('/patient-auth/sign-in');
          }}
          title={'Submission Successful'}
          subTitle={'Your application has been successfully submitted. We will reach out to you shortly.'}
        />
      )}
    </>
  );
}
