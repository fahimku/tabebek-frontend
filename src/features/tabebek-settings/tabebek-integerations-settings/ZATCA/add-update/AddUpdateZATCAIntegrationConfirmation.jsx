import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleSelectedBU } from 'src/features/business-unit/Users/config/UsersSlice';
import BodySite from 'src/features/clinical/blocks/chiefComplaintBlock/BodySite';

import i18n from 'src/i18n/i18n';
import { backIconStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { CreateIntegerationZATCA } from '../../config/IntegerationTabebekApi';

const AddUpdateZATCAIntegrationConfirmation = ({ setMode, mode }) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const { selectedBusinessUnit } = useSelector((state) => state.UsersSlice);
    const { control, reset, setValue, handleSubmit } = useForm({
        defaultValues: {
            business_unit_name: "",
            cr_number: "",
            vat_number: "",
            street: "",
            city: "",
            state: "",
            country_name: "Sauia Arabia",
            building_number: "",
            plot_identification: "",
            neighborhood: ""
        },
    });
    const body = {
        portal: "developer-portal",
        email: "waheed@eradah-pt.com",
        company_name: "Specialized Technology Solutions",
        organisation_unit_name: "Specialized Technology Solutions",
        organisation_name: "Specialized Technology Solutions",
        egs_serial_number: "1-SDSA|2-FGDS|3-SDFG",
        vat_number: "311635180600003",
        invoice_type: "0100",
        register_address: "Alwaha, Othman Ibn Affan Street, disctrict, Othman bin, Dammam 32254",
        auth_otp: "674285",
        business_category: "Technology Solutions"
    }


    useEffect(() => {
        dispatch(
            handleSelectedBU({
                check: 'search',
                value: selectedBusinessUnit?.name,
            })
        );
    }, []);

    const handleBUChange = (newValue) => {
        setValue("cr_number", logedinBusinessunitList[0]?.setting?.registration_number_length);
        setValue("vat_number", "311635180600003");
        setValue("business_unit_name", newValue?.name)

    };



    const handleZatacSubmit = async data => {
        console.log(data);
        body.company_name = data?.business_unit_name || "",
            body.organisation_unit_name = data?.business_unit_name || "",
            body.organisation_name = data?.business_unit_name || "",
            body.vat_number = data?.vat_number || ''
        body.register_address = `${data?.street} ${data?.city} ${data?.state} ${data?.country_name} ${data?.building_number} ${data?.plot_identification} ${data?.neighborhood} ` || "";
        dispatch(CreateIntegerationZATCA(body))
        reset();

    }
    return (
        <>
            <Grid container spacing={2} marginTop={0}>
                <Grid item xs={12} xl={8}>
                    <Grid
                        container
                        spacing={2}
                        component={'form'}
                        noValidate
                        onSubmit={handleSubmit((data) => handleZatacSubmit(data))}
                    >
                        <Grid item xs={12}>
                            <TitleWrapper>
                                <HeadTitle>
                                    <Typography component="span" sx={backIconStyle} onClick={() => setMode(null)}>
                                        {i18n.dir() === 'ltr' ? <ArrowBack /> : <ArrowForward />}
                                    </Typography>
                                    {mode === "add" ? `Add ZATCA Intergerations` : `Edit ZATCA Integeration`}
                                </HeadTitle>
                            </TitleWrapper>
                        </Grid>
                        <Grid item xs={12}>
                            <MuiAutoComplete
                                name="business_unit_id"
                                label={t('branch')}
                                disableClearable={true}
                                list={logedinBusinessunitList || []}
                                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                                getOptionLabel={(option) => option.name || logedinBusinessunitList[0]?.name}
                                changehandler={(newValue) => handleBUChange(newValue)}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                                placeholder={t('choose')}
                            />

                        </Grid>
                        <Grid item xs={12} md={6}>
                            <MuiTextField name="cr_number" label="CR Number" control={control} disabled />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <MuiTextField name="vat_number" label="VAT Number" control={control} disabled />
                        </Grid>
                        <Grid item xs={12}>
                            <TitleWrapper>
                                <HeadTitle>{t('address')}</HeadTitle>
                            </TitleWrapper>
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="street"
                                label={t('street')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="city"
                                label={t('city')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="state"
                                label={t('state')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="country_name"
                                control={control}
                                label="country"
                                disabled
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="building_number"
                                label={t('building_number')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="plot_identification"
                                label={t('plot_identification')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <MuiTextField
                                name="neighborhood"
                                label={t('neighborhood')}
                                required={false}
                                control={control}
                                rules={{
                                    required: false,
                                }}
                            />
                        </Grid>

                        <Grid item xs={12} textAlign="right">
                            <MuiSubmitBtn variant="contained" text="Save" />
                        </Grid>
                    </Grid>
                </Grid>
            </Grid >
        </>
    )
}

export default AddUpdateZATCAIntegrationConfirmation
export const appointmentStatusList = [
    'Scheduled',
    'Confirmed',
    'Arrived',
    'Visited',
    'Cancelled',
    'No Show',
    'Walk In',
];


const invoiceStatus = [
    "Approved",
    "Cancelled",
]


const patientContentList = ['FullName',
    'Title',
    'FirstName',
    'MiddleName',
    'FamilyName',]

const invoiceList = ['ReferenceNumber', 'Status', "IssueDate", "SubTotal", "Total", "TaxAmount", "OutStandingBalance", "link"]

const userContentList = [
    'Title',
    'FullName',];

const businessContentList = ['Name', 'Full Address'];