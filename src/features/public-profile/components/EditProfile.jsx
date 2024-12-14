import { WrapTextSharp } from '@mui/icons-material'
import { Box, Card, Grid, Stack } from '@mui/material'
import { t } from 'i18next'
import React from 'react'
import ReactCountryFlag from 'react-country-flag'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import MuiButton from 'src/components/form/MuiButton'
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField'
import MuiTextField from 'src/components/form/MuiTextField'
import { country_list } from 'src/services/shared/SharedObjects'

const EditProfile = () => {

    const { userData } = useSelector((state) => state.AuthSlice);
    console.log(userData)
    const { handleSubmit, reset, control, watch, setValue } = useForm({
        defaultValues: {
            name: userData?.name || "",
            email: userData?.email || "",
            country_id: null,
            phone: '',
        }
    })


    const editProfileHandler = data => {
        console.log(data);
    }

    return (
        <Grid item xs={12} md={8} component="form" novalidate onSubmit={handleSubmit(data => editProfileHandler(data))} >
            <Card sx={{ p: 3, textAlign: "center" }}>
                <Grid container spacing={3}>
                    <Grid item md={6} xs={12}>
                        <MuiTextField control={control} name="name" fullWidth label="Name" />
                    </Grid>
                    <Grid item md={6} xs={12}>
                        <MuiTextField control={control} name="email" fullWidth disabled label="Email Address" />
                    </Grid>
                    <Grid item md={6} xs={12}>
                        <MuiAutoComplete
                            name="country_id"
                            label={t('country')}
                            defaultValue={country_list[0]}
                            list={country_list}
                            // isOptionEqualToValue={(option, value) => option?.value === value?.value}
                            getOptionLabel={(option) => option?.label || ''}
                            renderOption={(props, option) => {
                                return (
                                    <li {...props}>
                                        <Box component="span" mr={2}>
                                            <ReactCountryFlag countryCode={option?.code} svg />
                                        </Box>
                                        {option?.label}
                                    </li>
                                );
                            }}
                            endIcon={
                                watch('country_id')?.code && <ReactCountryFlag countryCode={watch('country_id')?.code || ''} svg />
                            }
                            changehandler={(newValue) => {
                                setValue("country_id", newValue)
                            }}
                            control={control}

                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <MuiPhoneNumberField
                            name="phone"
                            defaultValue={watch('phone')}
                            label="Phone Number"
                            onChangeCallback={(phone, data) => {
                                setValue('phone', data?.inputValue);
                            }}
                            control={control}
                        />
                    </Grid>
                </Grid>



                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <MuiButton
                        type='submit'
                        text="save changes"
                        variant="contained"
                    />
                </Box>
            </Card>
        </Grid>
    )
}

export default EditProfile