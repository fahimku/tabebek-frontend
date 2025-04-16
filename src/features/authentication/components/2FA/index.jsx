import { Box, Container, Grid, OutlinedInput, Stack, styled, Typography } from "@mui/material";
import AdminAuthLayout from "../../AdminAuthLayout";
import React, { useEffect, useRef, useState } from 'react'
import { t } from "i18next";
import Page from "src/components/Page";
import { FormRightImage } from "../../styles";
import SideImage from '../../../../assets/images/reset_password.svg';
import { LoadingButton } from "@mui/lab";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ResendOTP2FA, RoleHasPermission, Verify2FA } from "../../config/AuthApi"
import { GetLogedinBusinessUnits } from '../../../header/config/HeaderApi';
import { handleSelectedBU } from "../../../business-unit/Users/config/UsersSlice";
import { maskEmail, maskPhone } from "src/constants/helper";
const ContentStyle = styled('div')(({ theme }) => ({
    maxWidth: 510,
    width: "100%",
    margin: 'auto',
    display: 'flex',
    minHeight: '100vh',
    flexDirection: 'column',
    justifyContent: 'center',
    overflow: "hidden",
    padding: theme.spacing(12, 0),
}));

const RootStyle = styled(Page)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        display: 'flex',
    },
}));
const TwoFactorAuthentication = () => {
    const dispatch = useDispatch();
    const { userData } = useSelector(state => state.AuthSlice);
    const navigate = useNavigate();

    const emailInputRefs = useRef([]);
    const phoneInputRefs = useRef([]);
    const [timer, setTimer] = useState(180);
    const [canResend, setCanResend] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [emailOtp, setEmailOtp] = useState(['', '', '', '', '', '']);
    const [phoneOtp, setPhoneOtp] = useState(['', '', '', '', '', '']);

    let permissions = [];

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



    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };
    const handleInputChange = (e, index, type) => {
        const { value } = e.target;
        if (!/^[0-9]*$/.test(value)) return;

        if (type === 'email') {
            const newOtp = [...emailOtp];
            newOtp[index] = value;
            setEmailOtp(newOtp);
            if (value && index < 5) emailInputRefs.current[index + 1].focus();
        } else {
            const newOtp = [...phoneOtp];
            newOtp[index] = value;
            setPhoneOtp(newOtp);
            if (value && index < 5) phoneInputRefs.current[index + 1].focus();
        }
    };
    const handleKeyDown = (e, index, type) => {
        if (e.key === 'Backspace' && !(type === 'email' ? emailOtp[index] : phoneOtp[index]) && index > 0) {
            const refs = type === 'email' ? emailInputRefs : phoneInputRefs;
            refs.current[index - 1].focus();
        }

    }


    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const body = {
            email_otp: null,
            two_factor_code: null
        }

        if (userData?.two_factor_method === 'both') {
            const emailCode = emailOtp.join('');
            const phoneCode = phoneOtp.join('');
            if (emailCode.length !== 6 || phoneCode.length !== 6) return;
            body.email_otp = emailCode;
            body.two_factor_code = phoneCode;
        } else {
            const code = userData?.two_factor_method === 'email'
                ? emailOtp.join('')
                : phoneOtp.join('');
            if (code.length !== 6) return;
            body.two_factor_code = code;
            body.email_otp = ""
        }



        dispatch(Verify2FA(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                if (userData?.user_settings?.is_practitioner) {
                    navigate("/doctor-dashboard");
                } else {
                    navigate("/dashboard");
                }
                dispatch(GetLogedinBusinessUnits(userData?.id))
                    .unwrap()
                    .then(({ data: { data } }) => {
                        dispatch(
                            handleSelectedBU({
                                check: 'search',
                                value: data[0]?.name,
                            })
                        );
                        dispatch(RoleHasPermission())
                            .unwrap()
                            .then(({ data: { data } }) => {
                                permissions = data;
                                // setAuth({permissions, accessToken});
                                // reset();
                            });
                    });
            } else {
                setEmailOtp(['', '', '', '', '', '']);
                setPhoneOtp(['', '', '', '', '', '']);
                emailInputRefs.current[0]?.focus();
            }
        });
    };
    const handleResendOtp = async () => {
        if (!canResend) return;
        setIsResending(true);
        try {
            const response = await dispatch(ResendOTP2FA()).unwrap();
            if (response?.data?.success) {
                setTimer(180);
                setCanResend(false);
                setEmailOtp(['', '', '', '', '', '']);
                setPhoneOtp(['', '', '', '', '', '']);
                emailInputRefs.current[0]?.focus();
            }
        } catch (error) {
            toast.error(t("Failed to send OTP. Please try again."));
        } finally {
            setIsResending(false);
        }
    };

    const isFormValid = () => {
        if (userData?.two_factor_method === 'both') {
            return emailOtp.join('').length === 6 && phoneOtp.join('').length === 6;
        }
        return (userData?.two_factor_method === 'email'
            ? emailOtp.join('').length === 6
            : phoneOtp.join('').length === 6);
    };

    return (
        <RootStyle title="Tabebek | 2FA ">
            <AdminAuthLayout />
            <Grid container component='main' sx={{ height: "100vh" }}>
                <Grid item xs={12} md={6}>
                    <Container maxWidth="sm">
                        <ContentStyle>
                            <Box component={"form"} onSubmit={handleVerifyOtp}>
                                <Typography variant="h3" gutterBottom>
                                    {userData?.two_factor_method === "both"
                                        ? t("Please Check Your Email and SMS")
                                        : t("Please Check Your ") + (
                                            userData?.two_factor_method === "email"
                                                ? t("Email")
                                                : t("Mobile")
                                        )}
                                </Typography>

                                {userData?.two_factor_method === "both" ? (
                                    <>
                                        <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                                            {t(`We've sent a 6-digit verification code to your Email ${maskEmail(userData?.email)}. Please enter the code below to complete the 2FA process. `)}
                                        </Typography>
                                        <Stack direction="row" justifyContent={"center"} spacing={3} sx={{ mb: 3 }}>
                                            {emailOtp.map((digit, index) => (
                                                <OutlinedInput
                                                    key={`email-${index}`}
                                                    value={digit}
                                                    onChange={(e) => handleInputChange(e, index, 'email')}
                                                    onKeyDown={(e) => handleKeyDown(e, index, 'email')}
                                                    inputRef={(el) => (emailInputRefs.current[index] = el)}
                                                    sx={{
                                                        fieldset: {
                                                            background: 'rgba(219, 219, 219, 0.4)',
                                                            borderColor: digit ? 'green !important' : '#DFE3E8 !important',
                                                            borderWidth: digit ? "2px !important" : "1px",
                                                            borderRadius: digit ? "8px" : "4px"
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
                                                            width: { xs: 50, sm: 65 },
                                                            height: { xs: 50, sm: 60 },
                                                        },
                                                    }}
                                                />
                                            ))}
                                        </Stack>

                                        <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                                            {t(`We've sent a 6-digit verification code to your Mobile Number ${maskPhone(userData?.phone)}. Please enter the code below to complete the 2FA process. `)}
                                        </Typography>
                                        <Stack direction="row" justifyContent={"center"} spacing={3} sx={{ mb: 3 }}>
                                            {phoneOtp.map((digit, index) => (
                                                <OutlinedInput
                                                    key={`phone-${index}`}
                                                    value={digit}
                                                    onChange={(e) => handleInputChange(e, index, 'phone')}
                                                    onKeyDown={(e) => handleKeyDown(e, index, 'phone')}
                                                    inputRef={(el) => (phoneInputRefs.current[index] = el)}
                                                    sx={{
                                                        fieldset: {
                                                            background: 'rgba(219, 219, 219, 0.4)',
                                                            borderColor: digit ? 'green !important' : '#DFE3E8 !important',
                                                            borderWidth: digit ? "2px !important" : "1px",
                                                            borderRadius: digit ? "8px" : "4px"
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
                                                            width: { xs: 50, sm: 65 },
                                                            height: { xs: 50, sm: 60 },
                                                        },
                                                    }}
                                                />
                                            ))}
                                        </Stack>
                                    </>
                                ) : (
                                    <>
                                        <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                                            {userData?.two_factor_method === "email" && <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                                                {t(`We've sent a 6-digit verification code to your Email ${maskEmail(userData?.email)}. Please enter the code below to complete the 2FA process. `)}
                                            </Typography>}
                                            {userData?.two_factor_method === "sms" && <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                                                {t(`We've sent a 6-digit verification code to your Mobile Number ${maskPhone(userData?.phone)}. Please enter the code below to complete the 2FA process. `)}
                                            </Typography>}
                                        </Typography>
                                        <Stack direction="row" justifyContent={"center"} spacing={3} sx={{ mb: 3 }}>
                                            {(userData?.two_factor_method === "email" ? emailOtp : phoneOtp).map((digit, index) => (
                                                <OutlinedInput
                                                    key={index}
                                                    value={digit}
                                                    onChange={(e) => handleInputChange(e, index, userData?.two_factor_method)}
                                                    onKeyDown={(e) => handleKeyDown(e, index, userData?.two_factor_method)}
                                                    inputRef={(el) => {
                                                        if (userData?.two_factor_method === "email") {
                                                            emailInputRefs.current[index] = el;
                                                        } else {
                                                            phoneInputRefs.current[index] = el;
                                                        }
                                                    }}
                                                    sx={{
                                                        fieldset: {
                                                            background: 'rgba(219, 219, 219, 0.4)',
                                                            borderColor: digit ? 'green !important' : '#DFE3E8 !important',
                                                            borderWidth: digit ? "2px !important" : "1px",
                                                            borderRadius: digit ? "8px" : "4px"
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
                                                            width: { xs: 50, sm: 65 },
                                                            height: { xs: 50, sm: 60 },
                                                        },
                                                    }}
                                                />
                                            ))}
                                        </Stack>
                                    </>
                                )}

                                <Stack spacing={4} direction="row" justifyContent="flex-start" sx={{ mb: 2 }}>
                                    <LoadingButton
                                        type="submit"
                                        variant="contained"
                                        disabled={!isFormValid()}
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
                            </Box>
                        </ContentStyle>
                    </Container>
                </Grid>
                <FormRightImage
                    item
                    xs={false}
                    sm={false}
                    md={6}
                    bgimg={SideImage}
                />
            </Grid>
        </RootStyle>
    )
}

export default TwoFactorAuthentication