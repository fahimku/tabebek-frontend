import React, { useCallback } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetApptConfirmationTemplates } from '../config/CommunicationsEmailSettingApi';
import { useEffect } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { Grid, Button } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useRef } from 'react';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { debounceFunc } from 'src/constants/helper';
import { handleApptFormType } from '../config/CommunicationsEmailSettingSlice';
import InvoiceConfirmationSettingTable from './patients-table/PatientsConfirmationSettingTable';
import AddUpdateInvoiceConfirmationSettings from './add-update/AddUpdatePatientsConfirmationSettings';
import AddUpdatePatientsConfirmationSettings from './add-update/AddUpdatePatientsConfirmationSettings';
import PatientsConfirmationSettingTable from './patients-table/PatientsConfirmationSettingTable';

const PatientsEmailSettingsMain = () => {
    const dispatch = useDispatch();
    const searchRef = useRef();
    const fetchRef = useRef(false);
    const { control, watch } = useForm({
        defaultValues: {
            search: '',
            type: 'Email',
            template_type: 'Patients',
        },
    });
    const { ApptConfirmationTemplatesList, isConfirmType } = useSelector(
        (state) => state.CommunicationsEmailSettingSlice
    );

    const [loading, setLoading] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRows, setTotalRows] = useState(0);
    const [isShow, setIsShow] = useState(true);

    const body = {
        start_point: 0,
        limit: 10,
        search: watch('search'),
        type: 'Email',
        template_type: 'Patients',
    };

    const fetchList = () => {
        setLoading(true);
        body.search = watch('search');
        body.template_type = watch('template_type');

        dispatch(GetApptConfirmationTemplates(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setLoading(false);
                    setTotalRows(data?.total_rows);
                }
            });
    };

    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        fetchList();
    }, []);

    const handleSearchChange = useCallback(
        debounceFunc((newValue) => {
            searchRef.current = newValue;
            body.search = searchRef.current;
            return fetchList();
        }, 1000),
        []
    );

    const handleType = (newValue) => {
        body.type = newValue;
        fetchList();
    };

    const handleTempType = (newValue) => {
        body.template_type = newValue;
        fetchList();
    };

    const handlePageChange = useCallback((page) => {
        body.start_point = page - 1;
        fetchList();
    }, []);

    const handlePerRowsChange = useCallback((newPerPage, page) => {
        body.start_point = 0;
        body.limit = newPerPage;
        fetchList();
        setRowsPerPage(newPerPage);
    }, []);

    const filters = (
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
            <Grid item xs={12} sx={6} md={6} lg={4}>
                <MuiTextField
                    innerRef={searchRef}
                    name="search"
                    label={t('search')}
                    placeholder={t('search')}
                    required={false}
                    changehandler={(newValue) => handleSearchChange(newValue)}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
        </Grid>
    );

    return (
        <>
            {isConfirmType === 'Patients' ? (
                <AddUpdatePatientsConfirmationSettings fetchList={fetchList} />
            ) : (
                <>
                    <TitleWrapper>
                        <HeadTitle></HeadTitle>
                        <Wrapper>
                            <Button
                                onClick={() => {
                                    dispatch(handleApptFormType('Patients'));
                                }}
                                size="small"
                                variant="outlined"
                                sx={{ textTransform: 'capitalize' }}
                                startIcon={<AddIcon />}
                            >
                                {t('new')}
                            </Button>
                        </Wrapper>
                    </TitleWrapper>
                    <PatientsConfirmationSettingTable
                        tableData={ApptConfirmationTemplatesList || []}
                        filters={isShow ? filters : ''}
                        loading={loading}
                        totalRows={totalRows}
                        handlePerRowsChange={handlePerRowsChange}
                        handlePageChange={handlePageChange}
                        fetchList={fetchList}
                    />
                </>
            )}
        </>
    );
};

export default PatientsEmailSettingsMain;
