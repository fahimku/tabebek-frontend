import { Grid } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next'
import MuiDialog from 'src/components/form/MuiDialog'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { AddPaymentTerms, GetPaymentTerms, UpdatePaymentTerms } from 'src/features/comapny-profile/config/CompanyProfileApi';
import { useDispatch } from 'react-redux';
const AddUpdatePaymentTerms = ({ open, close, item, mode, body }) => {
    console.log(body)
    const [paymentMode, setPaymentMode] = useState(null);
    const dispatch = useDispatch();

    const { handleSubmit, control, reset, setValue } = useForm({
        defaultValues: {
            payment_term: "",
            day_after: "",
            description: ""
        }
    })
    useEffect(() => {
        if (mode === "Edit") {
            setPaymentMode(item.id);
            setValue('payment_term', item?.payment_term);
            setValue('day_after', item?.day_after);
            setValue('description', item?.description);
        }
    }, [])
    const handleReset = () => {
        reset();
        setPaymentMode(null);
        dispatch(GetPaymentTerms(body));
        close()
    };
    const handleAddUpdatePaymentTerms = async data => {
        if (paymentMode !== null) {
            dispatch(
                UpdatePaymentTerms({
                    paymentMode,
                    data,
                })
            ).then(() => handleReset());
        } else {
            dispatch(AddPaymentTerms(data)).then(() => handleReset());
        }
    }

    return (
        <MuiDialog
            open={open}
            close={close}
            size="md"
            title={mode === "Edit" ? t("update_payment_terms") : t("add_payment_terms")}
        >
            <Grid
                container
                marginTop
                spacing={2}
                component="form"
                noValidate
                onSubmit={handleSubmit((data) => handleAddUpdatePaymentTerms(data))}
            >
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        label={t('payment_terms')}
                        name="payment_term"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        label={t('days_after')}
                        name="day_after"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        label={t('discription')}
                        name="description"
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6} />
                <Grid item xs={12} display="flex" justifyContent="flex-end">
                    <MuiSubmitBtn onClick={close} type="button" width="5.5rem" height="2.2rem" text={t('close')} />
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

export default AddUpdatePaymentTerms