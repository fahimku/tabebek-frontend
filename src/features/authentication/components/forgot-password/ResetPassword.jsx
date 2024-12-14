import { Visibility, VisibilityOff } from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import { Box, Container, Grid, IconButton, InputAdornment, Paper, Popper, Stack, styled, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { ResetPasswordApi } from '../../config/AuthApi';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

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


const ResetPassword = ({ email, setStep }) => {
    const dispatch = useDispatch();

    const navigate = useNavigate();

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



    const handleChangePassword = (data) => {
        if (data.new_password !== data.c_password) {
            return;
        }

        const body = {
            email,
            password: data.new_password,
        };

        dispatch(ResetPasswordApi(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    navigate("/auth/sign-in");
                    sessionStorage.clear("step")
                    setStep(1);
                }
            });
    };
    return (
        <Grid item xs={12} md={6}>
            <Container maxWidth="sm">
                <ContentStyle>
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
                </ContentStyle>
            </Container>
        </Grid>
    )
}

export default ResetPassword