import { ArrowBack, ArrowForward, Visibility, VisibilityOff } from "@mui/icons-material";
import { Autocomplete, Grid, IconButton, InputAdornment, Paper, Popper, Stack, TextField, Typography } from "@mui/material";
import { t } from "i18next";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiDatePicker from "src/components/form/MuiDatePicker";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";
import CustomDatePicker from "src/components/form/ReactDatePicker";
import { handleSOFilters, handleSOReset } from "src/features/billing-new/service-orders/config/ServiceOrderSlice";
import { AddCredentialPatient, GetCredentialPatient, UpdateCredentialPatient } from "src/features/patients/config/PatientApi";
import { handleCredentialPatient } from "src/features/patients/config/PatientSlice";
import { GetDoctorsBUApi } from "src/features/reports/config/ReportsApi";
import { GetBranchUsers } from "src/features/tabebek-settings/notification-settings/config/NotificationSettingsApi";
import i18n from "src/i18n/i18n";
import { backIconStyle, HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle";


const AddUpdateCredienticalSettings = ({ setShow }) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;
    const bussnessUnitId = logedinBusinessunitList[0]?.slot_info.business_unit_id;
    const { isCredential } = useSelector(state => state.PatientSlice);

    console.log(isCredential);

    const { id: patientId } = useParams()

    const { control, handleSubmit, reset, setValue, watch, register } = useForm({
        defaultValues: {
            staff_id: null,
            password: '',
            expired_date: ''
        }
    })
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


    const [doctors, setDoctors] = useState([]);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);

    const handlePasswordFocus = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handlePasswordBlur = () => {
        setAnchorEl(null);
    };
    const handleDocOpen = () => {
        if (doctors?.length === 0 && buID) {
            dispatch(GetBranchUsers(buID))
                .unwrap()
                .then(({ data }) => {
                    setDoctors(data?.data || []);
                });
        }
    };

    const handleExpiryDate = (newValue) => {
        setValue('expired_date', newValue);
    };
    const handleRefresh = () => {
        reset();
        setShow(false);
        dispatch(handleCredentialPatient(null));
    }

    useEffect(() => {
        if (isCredential?.id) {

            dispatch(GetDoctorsBUApi(buID))
                .unwrap()
                .then(({ data }) => {
                    setDoctors(data?.data || []);
                    const newdoc = data?.data?.find(i => i?.id === isCredential?.user_id)
                    setValue("staff_id", newdoc || null);
                });
            setValue("password", isCredential.password || "");
            setValue("expired_date", isCredential.expiry_date || "");
        }
    }, [])


    const handleCredientialSettinges = async (data) => {
        const body = {
            id: isCredential?.id || null,
            patient_id: patientId,
            user_id: data?.staff_id?.id,
            password: data.password,
            expiry_date: data.expired_date,
            status: true,
            business_unit_id: bussnessUnitId
        }
        dispatch(isCredential?.id ? UpdateCredentialPatient(body) : AddCredentialPatient(body)).unwrap().then(({ data }) => {
            if (data.success) {
                const body = {
                    patient_id: patientId
                }
                dispatch(GetCredentialPatient(body));
                handleRefresh()
            }
        })
    }

    return (
        <>
            <Grid
                container
                component={"form"}
                noValidate
                onSubmit={handleSubmit((data) => handleCredientialSettinges(data))}
                spacing={2}
                columnSpacing={{ xl: 3, lg: 2, md: 1, xs: 0 }}
            >
                <Grid item xs={12}>
                    <TitleWrapper>
                        <HeadTitle>
                            <Typography component="span" sx={backIconStyle} onClick={handleRefresh}>
                                {i18n.dir() === 'ltr' ? <ArrowBack /> : <ArrowForward />}
                            </Typography>
                            {isCredential?.id ? "Edit" : "Add"} Patient Credential
                        </HeadTitle>
                    </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>

                    <MuiAutoComplete
                        name="staff_id"
                        label={t('Users')}
                        isRequired={true}
                        list={doctors}
                        onOpen={() => handleDocOpen()}
                        getOptionLabel={(option) => option?.name || ''}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                    {/* <Autocomplete
                    name="staff_id"
                    size="small"
                    fullWidth
                    // sx={insuranceStyle}
                    options={doctors}
                    getOptionLabel={(option) => option?.name || ''}
                    value={soFilterObj?.staff_id}

                    onChange={(e, newValue) => handleDoctorChange(newValue)}
                    renderInput={(params) => (
                        <TextField focused {...params} required label={t('practitioner')} placeholder={t('choose')} />
                    )}
                    control={control}
                    rules={{
                        required: true
                    }}
                /> */}
                </Grid>
                <Grid item md={6} xs={12}>
                    <TextField
                        label={t("password")}
                        size="small"
                        focused
                        fullWidth
                        name="password"
                        required
                        type={showConfirmPassword ? "text" : "password"}
                        {...register('password', {
                            validate: validatePassword
                        })}
                        sx={{
                            fontWeight: 400,
                            fontSize: 16,
                            "&. MuiInputLabel-root": {
                                color: t => t.palette.primary.main
                            }
                        }}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        onFocus={handlePasswordFocus}
                        onBlur={handlePasswordBlur}
                        control={control}
                        rules={{
                            required: true
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <CustomDatePicker
                        label="Expiry Date"
                        name="expired_date"
                        selected={watch('expired_date')}
                        onChange={(newValue) => handleExpiryDate(newValue)}
                    />
                </Grid>
                <Grid item md={6} xs={false} />
                <Grid item xs={12} textAlign="right">
                    <MuiSubmitBtn variant="contained" text={isCredential?.id ? t("Update") : t('Save')} />
                </Grid>

            </Grid>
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
                            color={watch('password')?.length >= 8 ? 'success.main' : 'text.secondary'}
                        >
                            • {t("At least 8 characters")}
                        </Typography>
                    </Stack>
                </Paper>
            </Popper>
        </>
    )
}

export default AddUpdateCredienticalSettings