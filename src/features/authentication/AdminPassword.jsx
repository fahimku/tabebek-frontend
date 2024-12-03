import { Link as RouterLink, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';
// material
import { Box, Link, Container, Typography, styled, Grid } from '@mui/material';
// images
import SideImage from '../../assets/images/reset_password.svg';
import BhcfmsImage from '../../assets/images/bhcfms-logo.png';
import BellaImage from '../../assets/images/bella-logo.png';
import MoveImage from '../../assets/images/move-logo.png';
import AocImage from '../../assets/images/aoc-logo.png';
import SowtImage from '../../assets/images/sowt-logo.png';
import EarthyImage from '../../assets/images/earthy-logo.png';

// components
import Page from 'src/components/Page';

import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { useSelector } from 'react-redux';
import AdminAuthLayout from './AdminAuthLayout';
import PasswordForm from './components/PasswordForm';
import { FormRightImage } from './styles';

// ----------------------------------------------------------------------

const ContentStyle = styled('div')(({ theme }) => ({
    maxWidth: 400,
    margin: 'auto',
    display: 'flex',
    minHeight: '100vh',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: theme.spacing(12, 0),
}));

// ----------------------------------------------------------------------

const RootStyle = styled(Page)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        display: 'flex',
    },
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

export default function PatientPassword() {
    const [step, setStep] = useState(0);
    const dispatch = useDispatch();

    const { deviceKey } = useSelector((state) => state.AuthSlice);

    const stepOneFormik = useFormik({
        initialValues: {
            password: '',
            confirmPassword: '',
        },
        validationSchema: Yup.object().shape({
            password: Yup.string()
                .required('Password is required')
                .min(8, 'Password must be at least 8 characters long')
                .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
                .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
                .matches(/\d/, 'Password must contain at least one number')
                .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
            confirmPassword: Yup.string()
                .required('Confirm Password is required')
                .oneOf([Yup.ref('password'), null], 'Passwords must match'),
        }),
        onSubmit: async (values) => {
            console.log(values)
        }
    });

    const mainArr = [
        {
            title: 'Password for your Account',
            subTitle: 'Enter your details below.',
            component: (props) => <PasswordForm {...props} formik={stepOneFormik} />,
        },
    ];

    return (
        <RootStyle title="Tabebek Patient | Login">
            <AdminAuthLayout />
            <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
                <Grid item xs={12} md={6}>
                    <Container maxWidth="sm">
                        <ContentStyle>
                            {mainArr.map(({ title, subTitle, component }, index) => {
                                return index === step ? (
                                    <>
                                        <Box sx={{ mb: 5, display: 'flex', alignItems: 'center' }}>
                                            <Box sx={{ flexGrow: 1 }}>
                                                <Typography variant="h4" gutterBottom>
                                                    {title}
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{subTitle}</Typography>
                                            </Box>
                                        </Box>
                                        {component({ setStep, step })}
                                    </>
                                ) : (
                                    <></>
                                );
                            })}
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
}
