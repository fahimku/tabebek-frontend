import React, { useEffect } from 'react'
import { handleQuickSettingActivityLogs, storeQuickSettingOld } from '../../config/UsersSlice';
import { AddUpdateQuickSettings, GetQuickSettings } from '../../config/UsersApi';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { Grid, Typography, Switch, Badge, Box } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { BtnWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import MuiSwitch from 'src/components/form/MuiSwitch';
import BadgeCom from 'src/components/shared/BadgeCom';
import { toast } from 'react-toastify';


import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
const QuickSettings = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { handleSubmit, control, setValue, watch } = useForm({
        defaultValues: {
            see_income: false,
            allow_status_change: false,
            make_dimension: false,
            is_practitioner: false,
            allow_multiple_appointments: false,
            is_pos: false,
            inventory_request: false,
            is_medical_director: false,
            schedule_on_app: true,
            schedule_on_web: true,
            is_department_director: false,
            allow_referral: false,
            across_specialty_referral: false,
            send_daily_appointment_email: false,
            is_tele_health: false,
            allow_multi_device_login: false,
            inactive_user: false,
            allow_delete_assesment_forms: false,
            allow_edit_assesment_forms: false,
            allow_all_speciality_packages: false,
            allow_same_speciality_packages: false,
            edit_all_clinic_notes: false,
            copy_soap_note_same_speciality: false,
            two_fa_authentication: false,
            edit_my_clinic_notes: false,
            allow_stamp_signs: false,
            max_discount: 0,
            two_factor_status: "In Active",
            two_factor_method: { label: "Email", value: "email" },
            show_all_clinical_notes: false,
        },
    });
    const booleanFields = [
        "allow_status_change",
        'make_dimension',
        'is_practitioner',
        'allow_multiple_appointments',
        'is_pos',
        'inventory_request',
        'is_medical_director',
        'schedule_on_app',
        'schedule_on_web',
        'is_department_director',
        'allow_referral',
        'across_specialty_referral',
        'send_daily_appointment_email',
        'is_tele_health',
        'allow_multi_device_login',
        'allow_tele_health_appointment',
        'inactive_user',
        'allow_delete_assesment_forms',
        'allow_edit_assesment_forms',
        'allow_all_speciality_packages',
        'allow_same_speciality_packages',
        'edit_all_clinic_notes',
        'copy_soap_note_same_speciality',
        'two_fa_authentication',
        'edit_my_clinic_notes',
        'see_income',
        'allow_stamp_signs',
        "two_factor_status",
        "two_factor_method",
        "show_all_clinical_notes"
    ]
    const { singleUserData, quickSettingOld, quick_setting_activity_log } = useSelector((state) => state.UsersSlice);
    const { userData } = useSelector((state) => state.AuthSlice);
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
    const updateQuickSett = (data) => {
        // console.log({ data })
        const selectedMethod = data?.two_factor_method ? methods.find(m => m.value === data?.two_factor_method) : '';
        setValue("two_factor_method", selectedMethod);
        setValue('see_income', data?.see_income || false);
        setValue('allow_status_change', data?.allow_status_change || false);
        setValue('make_dimension', data?.make_dimension || false);
        setValue('is_practitioner', data?.is_practitioner || false);
        setValue('allow_multiple_appointments', data?.allow_multiple_appointments || false);
        setValue('is_pos', data?.is_pos || false);
        setValue('inventory_request', data?.inventory_request || false);
        setValue('is_medical_director', data?.is_medical_director || false);
        setValue('schedule_on_app', data?.schedule_on_app || false);
        setValue('schedule_on_web', data?.schedule_on_web || false);
        setValue('allow_stamp_signs', data?.allow_stamp_signs || false);
        setValue('is_department_director', data?.is_department_director || false);
        setValue("allow_multi_device_login", data?.allow_multi_device_login || false)
        setValue('allow_referral', data?.allow_referral || false);
        setValue('across_specialty_referral', data?.across_specialty_referral || false);
        setValue('send_daily_appointment_email', data?.send_daily_appointment_email || false);
        setValue('is_tele_health', data?.is_tele_health || false);
        setValue('inactive_user', data?.inactive_user === 'Active' ? false : true);
        setValue('allow_all_speciality_packages', data?.allow_all_speciality_packages || false);
        setValue('allow_same_speciality_packages', data?.allow_same_speciality_packages || false);
        setValue('edit_all_clinic_notes', data?.edit_all_clinic_notes || false);
        setValue('copy_soap_note_same_speciality', data?.copy_soap_note_same_speciality || false);
        setValue('show_all_clinical_notes', data?.show_all_clinical_notes || false);
        setValue('edit_my_clinic_notes', data?.edit_my_clinic_notes || false);
        setValue('allow_tele_health_appointment', data?.allow_tele_health_appointment || false);
        setValue('allow_edit_assesment_forms', data?.allow_edit_assesment_forms || false);
        setValue('allow_delete_assesment_forms', data?.allow_delete_assesment_forms || false);
        setValue('max_discount', data?.max_discount || false);
        setValue("two_factor_status", data?.two_factor_status === "Active" ? true : false);
        // setValue("two_factor_method", data?.two_factor_method?.value || "email");
    };


    useEffect(() => {
        if (singleUserData?.id || id) {
            dispatch(GetQuickSettings(singleUserData?.id || id))
                .unwrap()
                .then(({ data }) => {
                    if (data?.success && data?.data) {
                        const selectedMethod = data?.data?.two_factor_method ? methods.find(m => m.value === data?.data?.two_factor_method) : methods[0];
                        setValue("two_factor_method", selectedMethod);
                        updateQuickSett(data?.data);
                        dispatch(storeQuickSettingOld(data?.data));
                    }
                });
        }
    }, []);

    const handleAddQuickSettings = (data) => {
        console.log({ data });
        if (data?.two_factor_status && !data?.two_factor_method?.value) {
            toast.warn("Two Factor Method is required when Two Factor Authentication is Active.");
            return;
        }
        const body = {
            user_id: singleUserData?.id || id,
            see_income: data?.see_income,
            allow_status_change: data?.allow_status_change,
            make_dimension: data?.make_dimension,
            is_practitioner: data?.is_practitioner,
            allow_multiple_appointments: data?.allow_multiple_appointments,
            is_pos: data?.is_pos,
            inventory_request: data?.inventory_request,
            is_medical_director: data?.is_medical_director,
            schedule_on_app: data?.schedule_on_app,
            schedule_on_web: data?.schedule_on_web,
            allow_multi_device_login: data?.allow_multi_device_login,
            allow_stamp_signs: data?.allow_stamp_signs,
            is_department_director: data?.is_department_director,
            allow_referral: data?.allow_referral,
            across_specialty_referral: data?.across_specialty_referral,
            send_daily_appointment_email: data?.send_daily_appointment_email,
            inactive_user: data?.inactive_user ? 'InActive' : 'Active',
            allow_all_speciality_packages: data?.allow_all_speciality_packages,
            allow_same_speciality_packages: data?.allow_same_speciality_packages,
            edit_all_clinic_notes: data?.edit_all_clinic_notes,
            copy_soap_note_same_speciality: data?.copy_soap_note_same_speciality,
            edit_my_clinic_notes: data?.edit_my_clinic_notes,
            comment: '',
            activity_log: quick_setting_activity_log,
            allow_tele_health_appointment: data?.allow_tele_health_appointment,
            allow_edit_assesment_forms: data?.allow_edit_assesment_forms,
            max_discount: data?.max_discount,
            two_factor_method: data?.two_factor_status ? data?.two_factor_method?.value : '',
            two_factor_status: data?.two_factor_status ? "Active" : "In Active",
            show_all_clinical_notes: data?.show_all_clinical_notes,

        };
        dispatch(AddUpdateQuickSettings(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    updateQuickSett(body);
                    dispatch(
                        handleQuickSettingActivityLogs({
                            check: '',
                        })
                    );
                }
            });
    };

    useEffect(() => {
        dispatch(
            handleQuickSettingActivityLogs({
                check: '',
            })
        );
    }, []);
    const watchedBooleanFields = watch(booleanFields);
    useEffect(() => {
        const allChecked = watchedBooleanFields.every(value => value === true);
        setValue('check_all', allChecked);
    }, [watchedBooleanFields, setValue]);
    
    const handleCheckAll = (e) => {
        const isChecked = e.target.checked;
        booleanFields.forEach(field => {
            setValue(field, isChecked);
        });
    };
    
    return (
        <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleAddQuickSettings)}>
            <Grid item xs={12}>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                        <MuiTextField
                            name="max_discount"
                            label={t('Allowed Discount(%)')}
                            type="number"
                            inputValue={watch('max_discount')}
                            changehandler={(newValue) => {
                                if (newValue <= 100) {
                                    setValue('max_discount', newValue);
                                } else {
                                    toast.warn('% less than 100');
                                }
                            }}
                            control={control}
                            rules={{
                                required: false,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={8} textAlign={"right"}>
                        <Typography variant="body" sx={{ mr: 2 }} >
                            {t('Check All')}
                        </Typography>

                        <MuiSwitch
                            name="check_all"
                            control={control}
                            changehandler={handleCheckAll}
                            rules={{
                                required: false,
                            }}
                        />
                    </Grid>
                </Grid>
            </Grid>
            <Grid item xs={12} container direction={"columns"} >
                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            1
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Is Practitioner?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="is_practitioner"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Is Practitioner`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.is_practitioner ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            14
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Is Department Director?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="is_department_director"
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Is Department Director`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.is_department_director ? `active` : 'inactive',
                                })
                            );
                        }}
                        control={control}
                        rules={{
                            required: false,
                        }}

                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            2
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Is Medical Director?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="is_medical_director"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Is Medical Director`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.is_medical_director ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            15
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow Status Change?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_status_change"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Allow Status Change`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.allow_status_change ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            3
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Edit My Clinic Notes?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="edit_my_clinic_notes"
                        disabled={!buInfo?.setting?.edit_finilize_clinical_notes}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            16
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Edit All Practitioner Notes?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="edit_all_clinic_notes"
                        disabled={!buInfo?.setting?.edit_finilize_clinical_notes}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            4
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow Edit Assesment forms?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_edit_assesment_forms"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            17
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow Delete Assesment forms?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_delete_assesment_forms"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            5
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow Referral?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_referral"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Allow Referral`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.allow_referral ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            18
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Allow same speciality packages?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_same_speciality_packages"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            6
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow all specialities packages?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_all_speciality_packages"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            19
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Allow Multiple Appointments?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_multiple_appointments"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Allow Multiple Appointments`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.allow_multiple_appointments ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            7
                        </BadgeCom>
                        <Typography>{t('Can See Income?')}</Typography>
                    </Box>
                    <MuiSwitch
                        name="see_income"
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Can See Income`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.see_income ? `active` : 'inactive',
                                })
                            );
                        }}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            20
                        </BadgeCom>
                        <Typography variant="body" > {t('Make Dimension?')}</Typography>
                    </Box>
                    <MuiSwitch
                        name="make_dimension"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Make Dimension`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.make_dimension ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}

                    />
                </Grid>


                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            8
                        </BadgeCom>
                        <Typography variant='body'>
                            {t('Show schedule on application?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="schedule_on_app"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Show schedule on application`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.schedule_on_app ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            21
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Show schedule on web?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="schedule_on_web"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Show schedule on web`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.schedule_on_web ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            9
                        </BadgeCom>
                        <Typography variant='body'>
                            {t('Allow Tele-Health Appointments?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_tele_health_appointment"
                        control={control}
                        disabled={buInfo?.setting?.allow_telehealth_appointment ? false : true}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Allow Tele-Health Appointments`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.allow_tele_health_appointment ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            22
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Print Stamp and Signs?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_stamp_signs"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            10
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Is Point of sale(POS)?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="is_pos"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Is Point of sale(POS)`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.is_pos ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>



                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            23
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Allow multi devices login?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="allow_multi_device_login"
                        control={control}
                    />
                </Grid>


                <Grid item xs={12} md={6} sx={itemStyle} >
                    <Box sx={childStyle}>
                        <BadgeCom>
                            11
                        </BadgeCom>
                        <Typography variant="body" >
                            {t('Across Specialty Referral?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="across_specialty_referral"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Across Specialty Referral`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.across_specialty_referral ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>


                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            24
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Inventory Request?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="inventory_request"
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Inventory Request`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.inventory_request ? `active` : 'inactive',
                                })
                            );
                        }}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>


                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            12
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Inactive User')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="inactive_user"
                        control={control}
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Inactive User`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.inactive_user ? `active` : 'inactive',
                                })
                            );
                        }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            25
                        </BadgeCom>
                        <Typography variant="body">
                            {t('Send Daily Appointment Email?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="send_daily_appointment_email"
                        changehandler={(e) => {
                            dispatch(
                                handleQuickSettingActivityLogs({
                                    check: 'addUpdate',
                                    id: `Send Daily Appointment Email`,
                                    newLog: e.target.checked ? `active` : 'inactive',
                                    updatedBy: userData?.name,
                                    prevValue: quickSettingOld?.send_daily_appointment_email ? `active` : 'inactive',
                                })
                            );
                        }}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                {/* <MuiCheckBox
              label={t('Print Stamp and Signs?')}
              name="print_only_one"
              control={control}
              rules={{
                required: false,
              }}
            />  */}
                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            13
                        </BadgeCom>

                        <Typography variant="body" >
                            {t('show_all_clinical_notes')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="show_all_clinical_notes"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            26
                        </BadgeCom>

                        <Typography variant="body" >
                            {t('copy_soap_note_same_speciality')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="copy_soap_note_same_speciality"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                <Grid item xs={12} md={6} sx={itemStyle}>
                    <Box sx={childStyle}>
                        <BadgeCom>
                            14
                        </BadgeCom>

                        <Typography variant="body" >
                            {t('2FA Authentication?')}
                        </Typography>
                    </Box>
                    <MuiSwitch
                        name="two_factor_status"
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>

                {watch("two_factor_status") && <Grid item xs={12} md={6} sx={{ gap: 2 }} >
                    <MuiAutoComplete
                        name="two_factor_method"
                        list={methods}
                        // disableClearable={true}
                        value={watch("two_factor_method")}
                        getOptionLabel={option => option?.label || ''}
                        isOptionEqualToValue={(option, value) => option?.value === value?.isOptionEqualToValue}
                        control={control}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>}

            </Grid>
            <BtnWrapper item xs={12}>
                <MuiSubmitBtn variant="contained" text={t('save')} />
            </BtnWrapper>
        </Grid >
    )
}

export default QuickSettings
const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const childStyle = { display: "flex", alignItems: "center", gap: 1 }


const methods = [
    { label: "Email", value: "email" },
    { label: "SMS", value: "sms" },
    { label: "Both", value: "both" }
];