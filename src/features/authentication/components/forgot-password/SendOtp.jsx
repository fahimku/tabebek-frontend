import { Box, Button, Container, Grid, styled, Typography } from "@mui/material"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";
import { ForgotPasswordApi } from "../../config/AuthApi";
import { useForm } from "react-hook-form";
import { RouterLink } from "src/routes/components";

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


const SendOtp = ({ setStep, setEmail }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { handleSubmit, control, watch } = useForm();

    const handleSendCode = (data) => {
        dispatch(ForgotPasswordApi(data))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setEmail(watch("email"))
                    setStep(2)
                }
            });
    };
    return (
        <Grid item xs={12} md={6} >
            <Container maxWidth="sm">
                <ContentStyle>
                    {/* <Avatar src={orgLogo} sx={{ m: 1 }}></Avatar> */}
                    <Typography variant="h3" paragraph>
                        Forgot Password?
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                        Please enter your email or government ID to receive a an OTP for reset you password.
                    </Typography>
                    <Box
                        component="form"
                        noValidate
                        onSubmit={handleSubmit((data) => handleSendCode(data))}
                    >
                        <Box sx={{ mb: 2 }}>
                            <MuiTextField
                                margin="normal"
                                name="email"
                                label="Email"
                                control={control}
                                rules={{
                                    required: 'email required',
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: 'Invalid email',
                                    },
                                }}
                            />
                        </Box>
                        <MuiSubmitBtn text="Reset Password" variant='contained' width="100%" marginLeft="0" />
                        <Button fullWidth size="large" component={RouterLink} to={"/"} sx={{ mt: 1 }}>
                            Back
                        </Button>
                    </Box>
                </ContentStyle>
            </Container>
        </Grid>
    )
}

export default SendOtp