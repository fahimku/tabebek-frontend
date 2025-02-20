import { Grid } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { AddAllMedicalHistory, GetGlobalSpes } from '../../config/PatientApi';

const AddUpdateAllMedicalHistory = ({ setIsNew, selectedRow, setSelectedRow, fetchList, id }) => {
    const dispatch = useDispatch();
    const dataFetchRef = useRef();
    const { handleSubmit, control, reset, setValue, watch, getValues, setError, clearErrors } = useForm({
        defaultValues: {
            speciality_id: null,
            treatment_plan: '',
            physical_examination: '',
            present_illness: '',
            patient_history: '',
        },
    });

    const { globalSpesList } = useSelector((state) => state.PatientSlice);

    useEffect(() => {
        if (globalSpesList.length === 0) dispatch(GetGlobalSpes());
        if (selectedRow?.id) {
            setValue('speciality_id', selectedRow?.speciality_information);
            setValue('treatment_plan', selectedRow?.treatment_plan);
            setValue('physical_examination', selectedRow?.physical_examination);
            setValue('present_illness', selectedRow?.present_illness);
            setValue('patient_history', selectedRow?.patient_history);
        } else {
            reset();
            setSelectedRow(null);
        }
    }, []);

    const handleAllMdHsitroy = (data) => {
        const body = {
            patient_id: id,
            speciality_id: data?.speciality_id?.id || '',
            treatment_plan: data?.treatment_plan || '',
            physical_examination: data?.physical_examination || '',
            present_illness: data?.present_illness || '',
            patient_history: data?.patient_history || '',
        };
        dispatch(AddAllMedicalHistory(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    reset();
                    setIsNew(false);
                    setSelectedRow(null);
                    fetchList();
                }
            });
    };

    return (
        <>
            <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleAllMdHsitroy)}>
                <Grid item xs={12} md={3}>
                    <MuiAutoComplete
                        name="speciality_id"
                        label={t('Speciality')}
                        isRequired={true}
                        list={globalSpesList}
                        getOptionLabel={(option) => option?.name || ''}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={9} />
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="treatment_plan"
                        label={t('Treatment Plan')}
                        isRequired={true}
                        multiline={true}
                        rows={3}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="physical_examination"
                        label={t('Physical Examination')}
                        isRequired={true}
                        multiline={true}
                        rows={3}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="present_illness"
                        label={t('History of present Illness')}
                        isRequired={true}
                        multiline={true}
                        rows={3}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="patient_history"
                        label={t('Patient History')}
                        isRequired={true}
                        multiline={true}
                        rows={3}
                        control={control}
                        rules={{
                            required: true,
                        }}
                    />
                </Grid>
                <Grid item xs={12} align="right">
                    <MuiSubmitBtn text={t('save')} />
                </Grid>
            </Grid>
        </>
    );
};

export default AddUpdateAllMedicalHistory;
