import { Box, Grid, Typography } from '@mui/material'
import { t } from 'i18next';
import { UlDot } from 'src/services/shared/sharedStyle';
import MuiSwitch from 'src/components/form/MuiSwitch';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { GetPatientSettings, UpdatePatientSettings } from "src/features/business-unit/business-unit-profile/config/BusinessUnitApi.js"

const RequiredFieldsMain = () => {

    const dispatch = useDispatch()

    const { control, handleSubmit, setValue } = useForm({
        defaultValues: {
            nationality: false,
            language: false,
        }
    })

    const handleRequiredFields = (data) => {
        dispatch(UpdatePatientSettings({
            keyword: "required_field",
            value: {
                nationality: data?.nationality || false,
                language: data?.language || false
            }
        })).unwrap().then(({ data }) => {
            dispatch(GetPatientSettings({
                "keyword": "required_field"
            })).unwrap().then(({ data }) => {
                const newObj = data?.data?.value;
                setValue("language", newObj?.language)
                setValue("nationality", newObj?.nationality)
            })
        })
    }

    useEffect(() => {
        dispatch(GetPatientSettings({
            "keyword": "required_field"
        })).unwrap().then(({ data }) => {
            const newObj = data?.data?.value;
            setValue("language", newObj?.language)
            setValue("nationality", newObj?.nationality)
        })
    }, [])

    return (
        <Grid
            container
            spacing={2}
            component="form"
            noValidate
            marginTop
            onSubmit={handleSubmit((data) => handleRequiredFields(data))}
        >
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Nationality')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="nationality"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Language')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="language"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Title')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="title"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('First Name')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="first_name"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Middle Name')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="middle_name"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Family Name')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="family_name"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Gender')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="gender"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Date Of Birth')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="date_birth"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Phone Number')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="phone"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Email')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="email"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Marital Status')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="marital_status"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
                <Box sx={pStyle} >
                    <UlDot width="5px" height="5px" />
                    <Typography variant="body" >
                        {t('Location')}
                    </Typography>
                </Box>

                <MuiSwitch
                    name="location"
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} textAlign="right">
                <MuiSubmitBtn variant="contained" text={t('update')} />
            </Grid>
        </Grid>
    )
}

export default RequiredFieldsMain

const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const pStyle = { display: "flex", alignItems: "center" }