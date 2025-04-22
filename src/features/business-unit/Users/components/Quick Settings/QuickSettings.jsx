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

    const { handleSubmit, control, setValue, watch, getValues } = useForm({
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

    // const watchedBooleanFields = watch(booleanFields);
    // useEffect(() => {
    //     const allChecked = watchedBooleanFields.every(value => value === true);
    //     setValue('check_all', allChecked);
    // }, [watchedBooleanFields, setValue]);

    // const handleCheckAll = (e) => {
    //     const isChecked = e.target.checked;
    //     booleanFields.forEach(field => {
    //         setValue(field, isChecked);
    //     });
    // };

    const handleCheckAll = (e) => {
        const isChecked = e.target.checked;

        setValue('check_all', isChecked);

        booleanFields
        .filter(field => !['inactive_user', 'two_factor_status', 'two_factor_method'].includes(field))
        .forEach(field => {
            setValue(field, isChecked);
        });
    };
    
    const settingsConfig = [
        { field: "is_practitioner", label: "Is Practitioner?", badge: 1 },
        { field: "is_department_director", label: "Is Department Director?", badge: 2 },
        {
            field: "edit_my_clinic_notes",
            label: "Edit My Clinic Notes?",
            badge: 3,
            disabled: !buInfo?.setting?.edit_finilize_clinical_notes
          },
        { field: "is_medical_director", label: "Is Medical Director?", badge: 4 },
        { field: "show_all_clinical_notes", label: "Show All Clinical Notes?", badge: 5 },
        { field: "allow_status_change", label: "Allow Status Change?", badge: 6 },
        { field: "copy_soap_note_same_speciality", label: "Copy SOAP Note Same Speciality?", badge: 7 },
        {
          field: "edit_all_clinic_notes",
          label: "Edit All Practitioner Notes?",
          badge: 8,
          disabled: !buInfo?.setting?.edit_finilize_clinical_notes
        },
        { field: "allow_edit_assesment_forms", label: "Allow Edit Assesment forms?", badge: 9 },
        { field: "allow_delete_assesment_forms", label: "Allow Delete Assesment forms?", badge: 10 },
        { field: "allow_referral", label: "Allow Referral?", badge: 11 },
        { field: "allow_same_speciality_packages", label: "Allow same speciality packages?", badge: 12 },
        { field: "allow_all_speciality_packages", label: "Allow all specialities packages?", badge: 13 },
        { field: "allow_multiple_appointments", label: "Allow Multiple Appointments?", badge: 14 },
        { field: "see_income", label: "Can See Income?", badge: 15 },
        { field: "make_dimension", label: "Make Dimension?", badge: 16 },
        { field: "schedule_on_app", label: "Show schedule on application?", badge: 17 },
        { field: "schedule_on_web", label: "Show schedule on web?", badge: 18 },
        {
          field: "allow_tele_health_appointment",
          label: "Allow Tele-Health Appointments?",
          badge: 19,
          disabled: !buInfo?.setting?.allow_telehealth_appointment
        },
        { field: "allow_stamp_signs", label: "Print Stamp and Signs?", badge: 20 },
        { field: "is_pos", label: "Is Point of sale(POS)?", badge: 21 },
        { field: "allow_multi_device_login", label: "Allow multi devices login?", badge: 22 },
        { field: "across_specialty_referral", label: "Across Specialty Referral?", badge: 23 },
        { field: "inventory_request", label: "Inventory Request?", badge: 24 },
        { field: "inactive_user", label: "Inactive User", badge: 25 },
        { field: "send_daily_appointment_email", label: "Send Daily Appointment Email?", badge: 26 },
        { field: "two_factor_status", label: "2FA Authentication?", badge: 27 },
      
        // Conditional field (not a switch)
        {
          field: "two_factor_method",
          badge: null,
          isConditional: true,
          condition: (watch) => watch("two_factor_status") === true
        }
    ];
    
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
            
            {settingsConfig.map((setting, index) => {
            if (setting.isConditional && !setting.condition(watch)) return null;

            if (setting.field === "two_factor_method") {
                return (
                <Grid item xs={12} md={6} key={index} sx={{ gap: 2 }}>
                    <MuiAutoComplete
                        name="two_factor_method"
                        list={methods}
                        value={watch("two_factor_method")}
                        getOptionLabel={(option) => option?.label || ''}
                        isOptionEqualToValue={(option, value) => option?.value === value?.value}
                        control={control}
                        rules={{ required: false }}
                    />
                </Grid>
                );
            }

            return (
                <Grid item xs={12} md={6} key={index} sx={itemStyle}>
                <Box sx={childStyle}>
                    {setting.badge && <BadgeCom>{setting.badge}</BadgeCom>}
                    <Typography variant="body">{t(setting.label)}</Typography>
                </Box>
                <MuiSwitch
                    name={setting.field}
                    control={control}
                    disabled={setting.disabled}
                    changehandler={(e) => {
                    dispatch(
                        handleQuickSettingActivityLogs({
                        check: 'addUpdate',
                        id: setting.label,
                        newLog: e.target.checked ? 'active' : 'inactive',
                        updatedBy: userData?.name,
                        prevValue: quickSettingOld?.[setting.field] ? 'active' : 'inactive',
                        })
                    );
                    }}
                    rules={{ required: false }}
                />
                </Grid>
            );
            })}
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