import { Avatar, Box, Container, Grid, Paper, styled, Typography, OutlinedInput, FormHelperText, Stack, TextField, InputAdornment, IconButton, Popper, Button } from "@mui/material";
import { t } from "i18next";
import React, { useState, useRef, useEffect } from "react";
import { useForm, FormProvider as FormikProvider, Form } from "react-hook-form";
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../components/form/MuiTextField";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { LoadingButton } from '@mui/lab';
import { useDispatch } from "react-redux";
import { FormRightImage, FormWrapper } from "../styles";
import { orgLogo } from "../../../constants/icons";
import CopyRight from "./CopyRight";
import { ResetPasswordApi, VerifyEmail, SendEmailCode } from "../config/AuthApi";
import { useNavigate, useParams } from "react-router-dom";
import Page from "src/components/Page";
import SideImage from '../../../assets/images/reset_password.svg';
import BhcfmsImage from '../../../assets/images/bhcfms-logo.png';
import BellaImage from '../../../assets/images/bella-logo.png';
import MoveImage from '../../../assets/images/move-logo.png';
import AocImage from '../../../assets/images/aoc-logo.png';
import SowtImage from '../../../assets/images/sowt-logo.png';
import EarthyImage from '../../../assets/images/earthy-logo.png';
import AdminAuthLayout from "../AdminAuthLayout";
import { toast } from "react-toastify";
import { RouterLink } from "src/routes/components";

const getSideImage = () => {
  const location = window.location.origin;
  var imgSource = SideImage;
  if (location === 'https://bhcfms.tabebek.com') {
    imgSource = BhcfmsImage;
  } else if (location === 'https://bellapt.tabebek.com') {
    imgSource = BellaImage;
  } else if (location === 'https://move.tabebek.com') {
    imgSource = MoveImage;
  } else if (location === 'https://aoc.tabebek.com') {
    imgSource = AocImage;
  } else if (location === 'https://sowt.tabebek.com') {
    imgSource = SowtImage;
  } else if (location === 'https://earthy.tabebek.com') {
    imgSource = EarthyImage;
  } else {
    imgSource = SideImage;
  }
  return { imgSource };
};

const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 375,
  width: "100%",
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0),
}));

const ChangePasswordWithOtp = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const inputRefs = useRef([]);
  const [timer, setTimer] = useState(180); // 3 minutes
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handlePasswordFocus = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePasswordBlur = () => {
    setAnchorEl(null);
  };

  const { register, handleSubmit, watch, formState: { errors }, isSubmitting } = useForm({
    defaultValues: {
      new_password: "",
      c_password: "",
    },
    mode: "onChange",
  });

  const password = watch("new_password");

  const validatePassword = (value) => {
    const validations = {
      required: !value,
      minLength: value?.length < 8,
      letter: !/[a-zA-Z]/.test(value),
      number: !/[0-9]/.test(value),
      specialChar: !/[@$!%*?&]/.test(value)
    };

    if (validations.required) return "Password is required";
    if (validations.minLength) return "Password must be at least 8 characters";
    if (validations.letter) return "Password must contain at least one letter";
    if (validations.number) return "Password must contain at least one number";
    if (validations.specialChar) return "Password must contain at least one special character (@$!%*?&)";

    return true;
  };

  const validateConfirmPassword = (value) => {
    if (!value) return "Confirm Password is required";
    if (value !== password) return "Passwords must match";
    return true;
  };

  const handlePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const [isOtpVerified, setIsOtpVerified] = useState(false);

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

    // Only allow numbers
    if (!/^[0-9]*$/.test(value)) {
      return;
    }

    // Update OTP array
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      // Focus previous input when backspace is pressed on empty input
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length === 4) {
      if (otpValue === '0000') {
        toast.success(t("OTP verified successfully. You can now change your password."));
        setIsOtpVerified(true);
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
      const response = await dispatch(SendEmailCode(id)).unwrap();
      if (response?.data?.success) {
        toast.success(t("OTP sent successfully"));
        setTimer(180); // Reset timer to 3 minutes
        setCanResend(false);
        setOtp(['', '', '', '']); // Clear previous OTP
      }
    } catch (error) {
      toast.error(t("Failed to send OTP. Please try again."));
    } finally {
      setIsResending(false);
    }
  };

  const handleChangePassword = (data) => {
    if (data.new_password !== data.c_password) {
      return;
    }

    const body = {
      email: id,
      otp: otp.join(''),
      password: data.new_password,
    };

    // dispatch(ResetPasswordApi(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //     }
    //   });
    navigate("/auth/sign-in");
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <RootStyle title="Tabebek | Change Password">
        <AdminAuthLayout />
        <Grid container component="main" sx={{ height: "100vh" }}>
          <Grid item xs={12} md={6}>
            <Container maxWidth="sm">
              <ContentStyle>
                {!isOtpVerified ? (
                  <Box component="form" onSubmit={handleVerifyOtp}>
                    <Typography variant="h3" gutterBottom>
                      {t("Please check your email!")}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                      {t("We have emailed a 4-digit confirmation code to your registered email , please enter the code in below box to verify your email.")}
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
                            placeContent: {
                              fontWeight: 500,
                              fonySize: 20
                            }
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

                    <Stack spacing={4} direction="row" justifyContent="flex-start" sx={{ mb: 2 }}>
                      <LoadingButton
                        type="submit"
                        variant="contained"
                        disabled={otp.join('').length !== 4}
                        sx={{
                          mt: 3,
                          width: "100%",
                        }}
                      >
                        {t("Verify")}
                      </LoadingButton>
                    </Stack>

                    <Stack spacing={4} direction="row" justifyContent="flex-start" sx={{ mb: 2 }}>
                      <LoadingButton
                        variant="outlined"
                        onClick={handleResendOtp}
                        disabled={!canResend}
                        loading={isResending}
                        sx={{
                          textTransform: 'none',
                          width: "100%",
                        }}
                      >
                        {canResend
                          ? t("Resend Code")
                          : t("Resend Code in") + ` ${formatTime(timer)}`
                        }
                      </LoadingButton>
                    </Stack>
                    <Button fullWidth size="large" component={RouterLink} to={"/"}>
                      Back
                    </Button>
                  </Box>
                ) : (
                  <Box component="form" onSubmit={handleSubmit(handleChangePassword)}>
                    <Typography variant="h4" gutterBottom>
                      {t("Password For your Account")}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                      {t("Enter your password below.")}
                    </Typography>
                    <Stack spacing={3}>
                      <Box sx={{ mb: 3 }}>
                        <TextField
                          fullWidth
                          size="small"
                          focused
                          type={showPassword ? 'text' : 'password'}
                          label={t("New Password")}
                          {...register('new_password', {
                            validate: validatePassword
                          })}
                          sx={{
                            fontWeight: 400,
                            fontSize: 16
                          }}
                          onFocus={handlePasswordFocus}
                          onBlur={handlePasswordBlur}
                          error={Boolean(errors?.new_password)}
                          helperText={errors?.new_password?.message}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={handlePasswordVisibility} edge="end">
                                  {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Box>

                      <Box sx={{ mb: 3 }}>
                        <TextField
                          fullWidth
                          size="small"
                          focused
                          type={showConfirmPassword ? 'text' : 'password'}
                          label={t("Confirm New Password")}
                          {...register('c_password', {
                            validate: validateConfirmPassword
                          })}
                          sx={{
                            fontWeight: 400,
                            fontSize: 16
                          }}
                          error={Boolean(errors?.c_password)}
                          helperText={errors?.c_password?.message}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={handleConfirmPasswordVisibility} edge="end">
                                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Box>

                      <LoadingButton
                        fullWidth
                        type="submit"
                        variant="contained"
                        loading={isSubmitting}
                      >
                        {t("Change Password")}
                      </LoadingButton>
                    </Stack>
                  </Box>
                )}
                <Popper sx={{ zIndex: 999999 }} open={Boolean(anchorEl)} anchorEl={anchorEl} placement="bottom-start" disablePortal>
                  <Paper sx={{
                    background: '#f9f9f9',
                    padding: '10px',
                    borderRadius: '4px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  }}>
                    <Stack spacing={1} sx={{ pl: 1 }}>
                      <Typography
                        variant="caption"
                        color={/[A-Z]/.test(watch('new_password') || watch("c_password")) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One uppercase letter")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/[a-z]/.test(watch('new_password') || watch("c_password")) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One lowercase letter")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/\d/.test(watch('new_password') || watch("c_password")) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One number")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/[@$!%*?&]/.test(watch('new_password') || watch("c_password")) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One special character")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={(watch('new_password') || watch("c_password")).length >= 8 ? 'success.main' : 'text.secondary'}
                      >
                        • {t("At least 8 characters")}
                      </Typography>
                    </Stack>
                  </Paper>
                </Popper>
                {/* <CopyRight sx={{ mt: 5 }} /> */}
              </ContentStyle>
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
      </RootStyle>
    </>
  );
};

export default ChangePasswordWithOtp;
