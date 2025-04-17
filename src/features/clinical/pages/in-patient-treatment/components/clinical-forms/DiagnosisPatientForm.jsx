import { Box, CircularProgress, Grid, IconButton, Typography } from '@mui/material'
import { t } from 'i18next';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { Delete } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { GetNphiesGiveLists } from 'src/features/patients/config/PatientApi';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import { handleInsSOItemsWithDocs, handleInsuranceProvisionalDiagnosis } from "src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceSlice.js"
import { useLocation, useParams } from 'react-router-dom';
import { handleClincalProvisionalDiagnosis } from '../../../../config/ClinicalSlice';
import { toast } from 'react-toastify';

const DiagnosisPatientForm = ({ edit, view, templateData, templateID }) => {
    const dispatch = useDispatch();
    const { nphiesRelatedLists, diagnosisTypeList } = useSelector((state) => state.PatientSlice);
    const { provisionalDiagnosisArr } = useSelector((state) => state.ClinicalSlice);
    const searchRef = useRef('');
    const location = useLocation()
    const { control, handleSubmit, setValue, reset } = useForm({
        defaultValues: {
            search: '',
            status: '',
        },
    });
    const { params } = useParams();
    console.log({ templateData1: templateData })
    const [search, setSearch] = useState('');
    const [codeObj, setCodeObj] = useState(null);
    const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
    const fetchRef = useRef(false);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const hash = location.hash.replace("#", "");
        // console.log({ params })
        if (edit || view) {
            dispatch(handleClincalProvisionalDiagnosis({
                check: "list",
                value: templateData?.diagnosis || []
            }))
        }

    }, [])
    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        if (nphiesRelatedLists?.length === 0) dispatch(GetNphiesGiveLists(''));
    }, []);

    const handleCodeSearch = useCallback(
        debounceFunc(() => {
            if (searchRef.current) {
                setLoading(true);
                return dispatch(SearchICDCode(searchRef.current))
                    .unwrap()
                    .then(({ data }) => {
                        if (data?.success) {
                            setSearchedICDCodeList(data?.data);
                        }
                        setLoading(false);
                    });
            }
        }, 1000),
        []
    );


    const handleDCode = (newValue) => {
        setCodeObj(newValue);
        setLoading(false);
        if (provisionalDiagnosisArr?.length === 0) {
            var sFind = diagnosisTypeList?.find((v) => v?.code === 'principal');
            setValue('status', sFind);
        }
    };
    const checkIsEnableDT = (option) => {
        return option?.code === 'principal' && provisionalDiagnosisArr?.some((v) => v?.status?.code === 'principal');
    };
    const checkIsEnableD = (option) => {
        return provisionalDiagnosisArr?.some((v) => v?.id === option?.id);
    };

    const handleRemove = (deleteItem) => {
        dispatch(handleClincalProvisionalDiagnosis({ check: 'remove', value: deleteItem }));
        // dispatch(handleInsSOItemsWithDocs({ value: deleteItem, check: 'provisionalDiagnosisRemoveItem' }));
    };
    
    const handleCode = (data) => {        
        if (!codeObj || !data.status) {
            return toast.warn('please fill all fields.');
        }
        const value = {
            id: codeObj?.id,
            icd_code: codeObj?.icd_code,
            icd_description: codeObj?.icd_description,
            code_description: codeObj?.code_description,
            status: data?.status,
            type: data?.status?.code || '',
            section: 'Global',
        };
        dispatch(handleClincalProvisionalDiagnosis({ check: 'add', value }));
        setCodeObj(null);
        setSearch('');
        setValue('');
        reset();
    };
    return (
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}  >
            <Grid item xs={12}>
                <TitleWrapper>
                    <HeadTitle>{t('provisional_diagnosis')}</HeadTitle>
                </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
                <MuiAutoComplete
                    innerRef={searchRef}
                    label={t('diagnosis_code')}
                    disabled={view}
                    name="search"
                    loading={loading}
                    list={searchedICDCodeList}
                    getOptionDisabled={(option) => checkIsEnableD(option)}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option?.code_description || ''}
                    inputValue={search}
                    onInputChange={(newValue) => {
                        searchRef.current = newValue;
                        setSearch(newValue);
                    }}
                    handleKeyDown={(e) => handleCodeSearch(e)}
                    value={codeObj}
                    changehandler={(newValue) => handleDCode(newValue)}
                    endIcon={loading && <CircularProgress color="inherit" size={20} />}
                />
            </Grid>
            <Grid
                item
                xs={12}
                md={6}
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Box
                    sx={{
                        width: '100%',
                    }}
                >
                    <MuiAutoComplete
                        name="status"
                        label={t('Diagnosis Type')}
                        disabled={view}
                        getOptionDisabled={(option) => checkIsEnableDT(option)}
                        list={diagnosisTypeList}
                        getOptionLabel={(option) => option?.value || ''}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Box>
                <MuiSubmitBtn disabled={view} text={t('add')} width="5rem" />
            </Grid>
            <Grid item xs={12}>
                {provisionalDiagnosisArr?.map((item, i) => (
                    <Box
                        sx={{
                            bgcolor: '#eaecf1',
                            display: 'flex',
                            width: '100%',
                            justifyContent: 'space-between',
                            borderRadius: '0.3125rem',
                            p: '.5rem',
                            pb: '.2rem',
                            mb: i === provisionalDiagnosisArr.length ? '0' : '.2rem',
                        }}
                    >
                        <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status?.value || item?.diagnosis_type || ''} `}</Typography>

                        {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                        <IconButton sx={{ marginTop: '-0.3125rem' }} disabled={view}>
                            {/*|| aprGLen */}
                            <Delete onClick={() => handleRemove(item)} />
                        </IconButton>
                    </Box>
                ))}
            </Grid>
        </Grid>
    )
}

export default DiagnosisPatientForm