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

const RootStyle = styled(Page)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        display: 'flex',
    },
}));
const TwoFactorAuthentication = () => {
    const dispatch = useDispatch();
    const { userData } = useSelector(state => state.AuthSlice);



    const navigate = useNavigate();

    const inputRefs = useRef([]);
    const [timer, setTimer] = useState(180) // 3 minutes
    const [canResend, setCanResend] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', "", '']);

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

    const handleResendOtp = async () => {
        if (!canResend) return;

        setIsResending(true);
        try {
            const response = await dispatch(ResendOTP2FA()).unwrap();
            if (response?.data?.success) {
                setTimer(180); // Reset timer to 3 minutes
                setCanResend(false);
                setOtp(['', '', '', '', '', '']); // Clear previous OTP
            }
        } catch (error) {
            toast.error(t("Failed to send OTP. Please try again."));
        } finally {
            setIsResending(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const otpValue = otp.join('');
        if (otpValue.length === 6) {
            dispatch(Verify2FA({
                two_factor_code: otpValue
            })).unwrap().then(({ data }) => {
                if (data?.success) {
                    // setStep(3);
                    if (userData?.user_settings?.is_practitioner) {
                        navigate("/doctor-dashboard")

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
                    setOtp(['', '', '', '', '', '']);
                    inputRefs.current[0].focus();
                }
            })
        }
    };
    return (
        <RootStyle title="Tabebek | 2FA ">
            <AdminAuthLayout />
            <Grid container component='main' sx={{ height: "100vh" }}>
                <Grid item xs={12} md={6}>
                    <Container maxWidth="sm">
                        <ContentStyle>
                            <Box component={"form"} onSubmit={handleVerifyOtp}>
                                <Typography variant="h3" gutterBottom >
                                    {t(`Please check your ${userData?.two_factor_method === "email" ? "Email" : "Mobile Phone"}!`)}
                                </Typography>
                                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                                    {t(`We have emailed a 6-digit confirmation code to your ${userData?.two_factor_method === "email" ? "Email" : "Mobile Phone"} , please enter the code in below box to verify 2FA.`)}
                                </Typography>
                                <Stack direction="row" justifyContent={"center"} spacing={3} sx={{ mb: 3, mt: 3, width: "100%" }}>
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
                                <Stack spacing={4} direction="row" justifyContent="flex-start" sx={{ mb: 2 }}>
                                    <LoadingButton
                                        type="submit"
                                        variant="contained"
                                        disabled={otp.join('').length !== 6}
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