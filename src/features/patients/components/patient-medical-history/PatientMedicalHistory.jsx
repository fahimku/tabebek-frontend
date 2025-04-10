import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { backIconStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { useParams } from 'react-router-dom';
import { GetAllMedicalHistory } from '../../config/PatientApi';
import AddUpdateAllMedicalHistory from './AddUpdateAllMedicalHistory';
import PatientAllMdTable from './PatientAllMdTable';

const PatientMedicalHistory = () => {
    const dispatch = useDispatch();
    const dataFetchRef = useRef();
    const { allMedicalHistoryList } = useSelector((state) => state.PatientSlice);
    const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { clinical_medical_history_module } = roleHasPermissionList;
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    const fetchList = () => {
        setLoading(true);
        dispatch(GetAllMedicalHistory(id))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setLoading(false);
                }
            });
    };

    useEffect(() => {
        if (dataFetchRef.current) return;
        dataFetchRef.current = true;
        fetchList();
    }, []);

    const handleNew = () => {
        setIsNew(true);
        setSelectedRow(null);
    };
    const handleGoBack = () => {
        setIsNew(false);
    };

    return (
        <>
            <Box sx={patientWrapper}>
                <Box mb={2}>
                    <TitleWrapper>
                        <HeadTitle>
                            {isNew && (
                                <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                                    {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                                </Typography>
                            )}
                            {t('Medical History')}
                            {!isNew && clinical_medical_history_module?.add && (
                                <IconButton className="addIconStyle" onClick={() => handleNew()}>
                                    <AddIcon />
                                </IconButton>
                            )}
                        </HeadTitle>
                    </TitleWrapper>
                </Box>
                {isNew ? (
                    <AddUpdateAllMedicalHistory
                        isNew={isNew}
                        setIsNew={setIsNew}
                        selectedRow={selectedRow}
                        setSelectedRow={setSelectedRow}
                        fetchList={fetchList}
                        id={id}
                    />
                ) : (
                    <PatientAllMdTable
                        tableData={allMedicalHistoryList}
                        loading={loading}
                        setIsNew={setIsNew}
                        setSelectedRow={setSelectedRow}
                    />
                )}
            </Box>
        </>
    );
};

export default PatientMedicalHistory;
const patientWrapper = {
    boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
    borderRadius: '10px',
    padding: '13px',
    backgroundColor: '#fff',
};
