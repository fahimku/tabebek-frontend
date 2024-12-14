import { Grid } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog'
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { AddReminderProfile, GetDeliveryMethod, GetReminderProfile, GetTemplateType, UpdateReminderProfile } from 'src/features/comapny-profile/config/CompanyProfileApi';

const AddUpdateReminderNew = ({ open, close, item, mode, body }) => {
    console.log(item)
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [reminderMode, setReminderMode] = useState(null);
    const { deliveryMethodList, templateTypeList } =
        useSelector((state) => state.CompanyProfileSlice);



    const { control, setValue, handleSubmit, reset } = useForm()

    useEffect(() => {
        dispatch(GetDeliveryMethod());
        dispatch(GetTemplateType());
        dispatch(GetReminderProfile(body));
    }, []);

    useEffect(() => {
        if (mode === "Edit") {
            setReminderMode(item?.id);
            setValue("delivery_method_id", item.delivery_method_id);
            setValue("template_type_id", item.template_type_id);
            setValue("template_name", item.template_name);
            setValue("subject", item.subject);
            setValue("remimder_before_minutes", item.remimder_before_minutes);
            setValue("message", item.message);
        }
    }, [])

    const addupdateRemainderNewHandler = async data => {
        if (reminderMode !== null) {
            dispatch(
                UpdateReminderProfile({
                    reminderMode,
                    reminderObj: data,
                })
            ).then(() => {
                dispatch(GetReminderProfile(body));
                reset();
                setReminderMode("");
            });
        } else {
            dispatch(AddReminderProfile(data)).then(() => {
                dispatch(GetReminderProfile(body));
                reset();
                setReminderMode(null);
            });
        }
        close();

    }

    return (
        <MuiDialog
            open={open}
            close={close}
            size="md"
            title={mode === "Edit" ? t("update_reminder_new") : t("add_reminder_new")}
        >
            <Grid
                container
                marginTop
                spacing={2}
                component="form"
                noValidate
                onSubmit={handleSubmit(data => addupdateRemainderNewHandler(data))}
            >
                <Grid item xs={12} md={6}>
                    <MuiSelect
                        list={templateTypeList?.data}
                        label={t("delivery_method")}
                        name="delivery_method_id"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiSelect
                        list={deliveryMethodList?.data}
                        label={t("template_type")}
                        name="template_type_id"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        label={t("template_name")}
                        name="template_name"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        label={t("reminder_before_minutes")}
                        name="remimder_before_minutes"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <MuiTextField
                        label={t("subject")}
                        name="subject"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <MuiTextField
                        label={t("message")}
                        name="message"
                        multiline
                        rows={5}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} display="flex" justifyContent="flex-end">
                    <MuiSubmitBtn onClick={close} type="button" width="5.5rem" height="2.2rem" text={t('cancel')} />
                    <MuiSubmitBtn
                        type="submit"
                        variant="contained"
                        width="5.5rem"
                        height="2.2rem"
                        text={mode === 'Edit' ? t('update') : t('add')}
                    />
                </Grid>
            </Grid>
        </MuiDialog>
    )
}

export default AddUpdateReminderNew