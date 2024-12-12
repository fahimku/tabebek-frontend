import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  OutlinedInput,
  Stack,
  Button
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useNavigate, useParams, Link as RouterLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { SendEmailCode } from '../config/AuthApi';
import { FormRightImage } from '../styles';
import { getSideImage } from '../utils';
import AdminAuthLayout from '../AdminAuthLayout';
import Page from 'src/components/Page';
import { toast } from 'react-toastify';

const VerifyOtp = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const inputRefs = useRef([]);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(180); // 3 minutes
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => {
        setTimer((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearInterval(countdown);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleInputChange = (e, index) => {
    const { value } = e.target;
    if (!/^[0-9]*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length === 4) {
      if (otpValue === '0000') { // Replace with actual OTP verification
        toast.success(t("OTP verified successfully"));
        navigate(`/auth/reset-password/${email}`);
      } else {
        toast.error(t("Invalid OTP. Please try again."));
        setOtp(['', '', '', '']);
        inputRefs.current[0].focus();
      }
    }
  };

  const handleResendOtp = async () => {
    if (!canResend) return;

    setIsResending(true);
    try {
      const response = await dispatch(SendEmailCode(email)).unwrap();
      if (response?.data?.success) {
        toast.success(t("OTP sent successfully"));
        setTimer(180);
        setCanResend(false);
        setOtp(['', '', '', '']);
      }
    } catch (error) {
      toast.error(t("Failed to send OTP"));
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <Page title="Tabebek | Verify OTP">
      <AdminAuthLayout />
      <Grid container sx={{ height: '100vh' }}>
        <Grid item xs={12} md={6}>
          <Container>
            <Box
              sx={{
                maxWidth: 480,
                mx: 'auto',
                display: 'flex',
                minHeight: '100vh',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box component="form" onSubmit={handleVerifyOtp}>
                <Typography variant="h3" gutterBottom>
                  {t("Please check your email!")}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                  {t("We have emailed a 4-digit confirmation code to your email, please enter the code below to verify your email.")}
                </Typography>

                <Stack direction="row" spacing={3} justifyContent="flex-start" sx={{ mb: 3, mt: 3 }}>
                  {otp.map((digit, index) => (
                    <OutlinedInput
                      key={index}
                      size="small"
                      type="text"
                      value={digit}
                      inputRef={(el) => (inputRefs.current[index] = el)}
                      onChange={(e) => handleInputChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      sx={{
                        fieldset: {
                          background: 'rgba(219, 219, 219, 0.4)',
                          borderColor: digit ? 'green !important' : '#DFE3E8 !important',
                        },
                        input: {
                          color: '#000 !important',
                          fontWeight: 700,
                          fontSize: '2rem !important',
                        },
                      }}
                      placeholder="-"
                      inputProps={{
                        maxLength: 1,
                        inputMode: 'numeric',
                        pattern: '[0-9]*',
                        sx: {
                          p: 0,
                          textAlign: 'center',
                          width: { xs: 60, sm: 75 },
                          height: { xs: 60, sm: 70 },
                        },
                      }}
                    />
                  ))}
                </Stack>

                <Stack spacing={2}>
                  <LoadingButton
                    fullWidth
                    type="submit"
                    variant="contained"
                    disabled={otp.join('').length !== 4}
                  >
                    {t("Verify")}
                  </LoadingButton>

                  <LoadingButton
                    fullWidth
                    variant="outlined"
                    onClick={handleResendOtp}
                    disabled={!canResend}
                    loading={isResending}
                  >
                    {canResend
                      ? t("Resend Code")
                      : t("Resend Code in") + ` ${formatTime(timer)}`
                    }
                  </LoadingButton>

                  <Button
                    fullWidth
                    component={RouterLink}
                    to="/auth/forgot-password"
                    sx={{ mt: 1 }}
                  >
                    {t("Back")}
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Container>
        </Grid>
        <FormRightImage
          item
          xs={false}
          sm={false}
          md={6}
          bgimg={getSideImage()?.imgSource}
        />
      </Grid>
    </Page>
  );
};

export default VerifyOtp;
