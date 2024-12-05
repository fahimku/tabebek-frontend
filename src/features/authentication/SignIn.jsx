import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CopyRight from './components/CopyRight';
import { orgLogo } from '../../constants/icons';
import { FormRightImage, FormWrapper, MainLogo, RememberWrapper } from './styles';
import { useForm } from 'react-hook-form';
// import { Link as RouterLink } from 'react-router-dom';
import {
  Stack,
  IconButton,
  InputAdornment,
  TextField,
  Popper,
  Paper,
  styled,
  Container,
  Link
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { RoleHasPermission, UserSignIn } from './config/AuthApi';
import { useDispatch } from 'react-redux';
import SideImage from '../../assets/images/sign_in.svg';
import BhcfmsImage from '../../assets/images/bhcfms-logo.png';
import BellaImage from '../../assets/images/bella-logo.png';
import MoveImage from '../../assets/images/move-logo.png';
import AocImage from '../../assets/images/aoc-logo.png';
import SowtImage from '../../assets/images/sowt-logo.png';
import EarthyImage from '../../assets/images/earthy-logo.png';
import { handleSelectedBU } from '../business-unit/Users/config/UsersSlice';
import { GetLogedinBusinessUnits } from '../header/config/HeaderApi';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { handleNotifications } from '../header/config/HeaderSlice';
import Page from 'src/components/Page';
import AdminAuthLayout from './AdminAuthLayout';
import { RouterLink } from 'src/routes/components';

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

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
  });

  let accessToken = [];
  let permissions = [];

  const { deviceKey } = useSelector((state) => state.AuthSlice);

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

  const handlePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handlePasswordFocus = (event) => {
    setAnchorEl(event.currentTarget);
    console.log(event.currentTarget);
  };

  const handlePasswordBlur = () => {
    setAnchorEl(null);
  };

  const handleLogin = (data) => {
    data.login_type = 'web' || '';
    data.device_key = deviceKey || '';
    dispatch(UserSignIn(data))
      .unwrap()
      .then(({ data }) => {
        accessToken = data?.data?.accessToken;
        if (data?.success) {
          navigate('/dashboard');
          dispatch(
            handleNotifications({
              check: 'N_COUNT',
              count: data?.data?.notification_count || 0,
            })
          );
          dispatch(GetLogedinBusinessUnits(data?.data?.id))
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
                  reset();
                });
            });
        }
      });
  };

  return (
    <RootStyle title="Tabebek | Login">
      <AdminAuthLayout />
      <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
        <Grid item xs={12} md={6}>
          <Container>
            <ContentStyle>
              <Box component="form" noValidate onSubmit={handleSubmit((data) => handleLogin(data))}>
                <Typography variant="h4" gutterBottom>
                  {t("Sign in to Tabebek")}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                  {t("Enter your details below.")}
                </Typography>

                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t("Email")}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    error={Boolean(errors.email)}
                    helperText={errors?.email?.message}
                    sx={{
                      input: {
                        fontWeight: 400,
                        fontSize: 16
                      }
                    }}
                  />

                  <TextField
                    fullWidth
                    size="small"
                    focused
                    type={showPassword ? 'text' : 'password'}
                    label={t("Password")}
                    {...register('password', {
                      validate: validatePassword
                    })}
                    sx={{
                      input: {
                        fontWeight: 400,
                        fontSize: 16
                      }
                    }}
                    onFocus={handlePasswordFocus}
                    onBlur={handlePasswordBlur}
                    error={Boolean(errors?.password)}
                    helperText={errors?.password?.message}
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
                </Stack>

                <Stack direction="row" alignItems="center" justifyContent="flex-end" sx={{ my: 2 }}>
                  <Link component={RouterLink} variant="subtitle2" to="/auth/forgot-password">
                    {t("Forgot password?")}
                  </Link>
                </Stack>

                <LoadingButton
                  fullWidth
                  size="large"
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                >
                  {t("Login")}
                </LoadingButton>

                <Popper
                  sx={{ zIndex: 999999 }}
                  open={Boolean(anchorEl)}
                  anchorEl={anchorEl}
                  placement="bottom-start"
                  disablePortal
                  style={{ width: "100% !important" }}
                >
                  <Paper sx={{
                    background: '#f9f9f9',
                    padding: '10px',
                    borderRadius: '4px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  }}>
                    <Stack spacing={1} sx={{ pl: 1 }}>
                      <Typography
                        variant="caption"
                        color={/[A-Z]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One uppercase letter")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/[a-z]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One lowercase letter")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/\d/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One number")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={/[@$!%*?&]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                      >
                        • {t("One special character")}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={watch('password').length >= 8 ? 'success.main' : 'text.secondary'}
                      >
                        • {t("At least 8 characters")}
                      </Typography>
                    </Stack>
                  </Paper>
                </Popper>
              </Box>
              <CopyRight />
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
  );
};

export default SignIn;
