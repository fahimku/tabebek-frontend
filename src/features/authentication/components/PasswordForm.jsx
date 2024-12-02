import { useState } from 'react';
import { Icon } from '@iconify/react';
import eyeFill from '@iconify/icons-eva/eye-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
// material
import { Grid, TextField, IconButton, InputAdornment, Typography, Box, Popper } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

// ----------------------------------------------------------------------

export default function PasswordForm({ formik }) {
    const [showPassword, setShowPassword] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState({
        hasLength: false,
        hasUpperCase: false,
        hasLowerCase: false,
        hasNumber: false,
        hasSpecialChar: false,
    });
    const [anchorEl, setAnchorEl] = useState(null);

    const { errors, touched, isSubmitting, handleSubmit, getFieldProps } = formik;

    const handleShowPassword = () => {
        setShowPassword((show) => !show);
    };

    const handlePasswordChange = (e) => {
        const password = e.target.value;
        formik.setFieldValue('password', password);

        // Update password strength conditions
        setPasswordStrength({
            hasLength: password.length >= 8,
            hasUpperCase: /[A-Z]/.test(password),
            hasLowerCase: /[a-z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        });
    };

    const handleFocus = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleBlur = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    const getConditionStyle = (condition) => ({
        color: condition ? 'green' : 'red',
        fontSize: '14px',
        marginBottom: '4px',
    });

    return (
        <form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    {/* Password Field */}
                    <TextField
                        fullWidth
                        type={showPassword ? 'text' : 'password'}
                        label="Password"
                        focused
                        size="small"
                        {...getFieldProps('password')}
                        onChange={handlePasswordChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleShowPassword} edge="end">
                                        <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        error={Boolean(touched.password && errors.password)}
                        helperText={touched.password && errors.password}
                    />
                    {/* Password Strength Popper */}
                    <Popper sx={{ zIndex: 999999 }} open={open} anchorEl={anchorEl} placement="bottom-start" disablePortal>
                        <Box
                            sx={{
                                background: '#f9f9f9',
                                padding: '10px',
                                borderRadius: '4px',
                                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                            }}
                        >
                            <Typography variant="body2" sx={{ marginBottom: '8px', fontWeight: 600 }}>
                                Password must include:
                            </Typography>
                            <Typography style={getConditionStyle(passwordStrength.hasLength)}>• At least 8 characters</Typography>
                            <Typography style={getConditionStyle(passwordStrength.hasUpperCase)}>
                                • At least one uppercase letter
                            </Typography>
                            <Typography style={getConditionStyle(passwordStrength.hasLowerCase)}>
                                • At least one lowercase letter
                            </Typography>
                            <Typography style={getConditionStyle(passwordStrength.hasNumber)}>• At least one number</Typography>
                            <Typography style={getConditionStyle(passwordStrength.hasSpecialChar)}>
                                • At least one special character (!@#$%^&*)
                            </Typography>
                        </Box>
                    </Popper>
                </Grid>

                <Grid item xs={12}>
                    {/* Confirm Password Field */}
                    <TextField
                        fullWidth
                        type={showPassword ? 'text' : 'password'}
                        label="Confirm Password"
                        focused
                        size="small"
                        {...getFieldProps('confirmPassword')}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleShowPassword} edge="end">
                                        <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                        helperText={touched.confirmPassword && errors.confirmPassword}
                    />
                </Grid>

                <Grid item xs={12}>
                    <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
                        Set Password
                    </LoadingButton>
                </Grid>
            </Grid>
        </form>
    );
}
