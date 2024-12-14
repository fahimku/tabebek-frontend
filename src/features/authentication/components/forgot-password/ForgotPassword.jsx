import { Grid, styled } from "@mui/material";
import Page from "src/components/Page";
import AdminAuthLayout from "../../AdminAuthLayout";
import SendOtp from "./SendOtp";
import { useEffect, useState } from "react";
import { FormRightImage } from "../../styles";
import SideImage from '../../../../assets/images/reset_password.svg';
import VerifyOtp from "./VerifyOtp";
import ResetPassword from "./ResetPassword";


const RootStyle = styled(Page)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        display: 'flex',
    },
}));



const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');



    return (
        <RootStyle title="Tabebek | Reset Password" >
            <AdminAuthLayout />
            <Grid container component="main" sx={{ height: '100vh' }}>
                {step === 1 && <SendOtp setStep={setStep} setEmail={setEmail} />}
                {step === 2 && <VerifyOtp setStep={setStep} email={email} />}
                {step === 3 && <ResetPassword email={email} setStep={setStep} />}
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

export default ForgotPassword