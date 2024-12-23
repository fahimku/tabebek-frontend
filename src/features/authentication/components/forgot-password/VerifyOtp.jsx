import { Box, Button, Container, Grid, OutlinedInput, Stack, styled, Typography } from '@mui/material'
import { t } from 'i18next';
import { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { RouterLink } from 'src/routes/components';
import { LoadingButton } from '@mui/lab';
import { ForgotPasswordApi, VerifyEmail } from '../../config/AuthApi';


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


const VerifyOtp = ({ setStep, email }) => {
    const dispatch = useDispatch();

    const inputRefs = useRef([]);
    const [timer, setTimer] = useState(180) // 3 minutes
    const [canResend, setCanResend] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '']);

    useEffect(() => {
        inputRefs.current[0].focus();
    }, [])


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
            dispatch(VerifyEmail({
                email,
                otp: otpValue
            })).unwrap().then(({ data }) => {
                if (data?.success) {
                    setStep(3);
                } else {
                    setOtp(['', '', '', '']);
                    inputRefs.current[0].focus();
                }
            })
        }
    };

    const handleResendOtp = async () => {
        if (!canResend) return;

        setIsResending(true);
        try {
            const response = await dispatch(ForgotPasswordApi({ email })).unwrap();
            if (response?.data?.success) {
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

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };


    return (
        <Grid item xs={12} md={6}>
            <Container maxWidth="sm">
                <ContentStyle>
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
                                            borderWidth:digit ?  "2px !important" :"1px",
                                            borderRadius:digit ? "8px" :"4px"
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
                        <Button fullWidth size="large" component={RouterLink} onClick={() => setStep(1)}>
                            Back
                        </Button>
                    </Box>
                </ContentStyle>
            </Container>
        </Grid>
    )
}

export default VerifyOtp