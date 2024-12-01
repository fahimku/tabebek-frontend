import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CopyRight from './components/CopyRight';
import { orgLogo } from '../../constants/icons';
import { FormRightImage, FormWrapper, MainLogo, RememberWrapper } from './styles';
import MuiTextField from '../../components/form/MuiTextField';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Container, IconButton, styled } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import MuiButton from '../../components/form/MuiButton';
import { useTranslation } from 'react-i18next';
import { RoleHasPermission, UserSignIn } from './config/AuthApi';
import { useDispatch } from 'react-redux';
import SideImage from '../../assets/images/tabebek-logo.png';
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
  // const { setAuth } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { handleSubmit, control, reset, setValue } = useForm();
  const { deviceKey } = useSelector((state) => state.AuthSlice);

  let accessToken = [];
  let permissions = [];

  const [showPassword, setShowPassword] = useState(true);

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
                  // setAuth({ permissions, accessToken });
                  reset();
                });
            });
        }
      });
  };

  return (
    <>
      <RootStyle title="Tabebek | Login">
        <AdminAuthLayout />
        <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
          <Grid item xs={12} md={6} >
            <Container>
              <ContentStyle>
                {/* <FormWrapper> */}
                {/* <MainLogo src={orgLogo} /> */}
                {/* <img
            src={orgLogo}
            style={{
              // width: '14px',
              height: '6rem',
            }}
          /> */}
                <Box sx={{ mb: 5, display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h4" gutterBottom>
                      Sign in to Tabebek
                    </Typography>
                    <Typography sx={{ color: 'text.secondary' }}>
                      Enter your details below.
                    </Typography>
                  </Box>
                </Box>
                <Box component="form" noValidate onSubmit={handleSubmit((data) => handleLogin(data))}>
                  <MuiTextField
                    margin="normal"
                    name="email"
                    label={t('email')}
                    control={control}
                    rules={{
                      required: t('email_required'),
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: t('invalid_email'),
                      },
                    }}
                  />
                  <MuiTextField
                    margin="normal"
                    name="password"
                    label={t('password')}
                    type={showPassword ? 'password' : 'text'}
                    control={control}
                    rules={{ required: t('password_required') }}
                  >
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </MuiTextField>
                  <RememberWrapper>
                    <Box></Box>
                    {/* <MuiCheckBox
                name="remember_me"
                label={t("remember_me")}
                control={control}
                rules={{
                  required: false,
                }}
              /> */}

                    <Box
                      sx={{
                        fontSize: '12px',
                        a: {
                          textDecoration: 'underline',
                          color: (t) => t.palette.primary.dark,
                        },
                      }}
                    >
                      <Link to="/auth/forgot-password">{t('forgot_password')}</Link>
                    </Box>
                  </RememberWrapper>
                  <MuiButton type="submit" text={t('login')} width="100%" />
                  {/* <Divider>{t("or")}</Divider>
            <MuiButton text={t("continue_with_google")} width="100%" /> */}
                  {/* <MuiButton
              type="type"
              text="Update"
              width="100%"
              onClick={() => {
                setValue("email", "rizwanullah");
                setValue("password", "123");
              }}
            /> */}
                  {/* <LinkWrapper>
              {t("already_account")}
              <Link to="/auth/register">{t("register")}</Link>
            </LinkWrapper> */}
                  <CopyRight />
                </Box>
                {/* </FormWrapper> */}
              </ContentStyle>
            </Container>
          </Grid>
          {/* <Grid item xs={12} sm={8} md={7}>
        <video autoPlay muted loop style={videostyle}>
          <source src={slideVideo} type="video/mp4" />
          Your device does not support playing 'video/mp4' videos
        </video>
      </Grid> */}
          <FormRightImage
            item
            xs={false}
            sm={false}
            md={6}
            bgimg={getSideImage()?.imgSource}
          // bgimg="https://source.unsplash.com/random"
          />
        </Grid>
      </RootStyle>
    </>
  );
};

export default SignIn;
// const videostyle = {
//   position: "absolute",
//   width: "auto",
//   height: "auto",
//   minHeight: "100%",
// };
