import { Box, CircularProgress, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { handleInsSOItemsWithDocs, handleInsuranceProvisionalDiagnosis } from '../config/ServiceOrderInsuranceSlice';
import { toast } from 'react-toastify';
import { GetNphiesGiveLists } from 'src/features/patients/config/PatientApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { debounceFunc } from 'src/constants/helper';
import { useLocation } from 'react-router-dom';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';

const InsuranceProvisionalDiagnosis = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const searchRef = useRef('');
  const { nphiesRelatedLists, diagnosisTypeList } = useSelector((state) => state.PatientSlice);
  const { provisionalDiagnosisArr, aprGLen } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { control, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [search, setSearch] = useState('');
  const [codeObj, setCodeObj] = useState(null);
  const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (nphiesRelatedLists?.length === 0) dispatch(GetNphiesGiveLists(''));
  }, []);

  //  call debounce callback for search
  const handleCodeSearch = React.useCallback(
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

  const handleRemove = (deleteItem) => {
    dispatch(handleInsuranceProvisionalDiagnosis({ check: 'remove', value: deleteItem }));
    dispatch(handleInsSOItemsWithDocs({ value: deleteItem, check: 'provisionalDiagnosisRemoveItem' }));
  };

  const handleCode = (data) => {
    dispatch(handleServiceOrderStatus(true));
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
    dispatch(handleInsuranceProvisionalDiagnosis({ check: 'add', value }));
    setCodeObj(null);
    setSearch('');
    setValue('');
    reset();
  };

  const checkIsEnableDT = (option) => {
    return option?.code === 'principal' && provisionalDiagnosisArr?.some((v) => v?.status?.code === 'principal');
  };
  const checkIsEnableD = (option) => {
    return provisionalDiagnosisArr?.some((v) => v?.id === option?.id);
  };

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('provisional_diagnosis')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          innerRef={searchRef}
          label={t('diagnosis_code')}
          disabled={viewOnly}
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
            disabled={viewOnly}
            getOptionDisabled={(option) => checkIsEnableDT(option)}
            list={diagnosisTypeList}
            getOptionLabel={(option) => option?.value || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
        <MuiSubmitBtn disabled={viewOnly} text={t('add')} width="5rem" />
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
            <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status?.value || item?.status?.type || item?.diagnosis_type || item?.type || ''} `}</Typography>

            {/* <IconButton>
                <EditIcon />
              </IconButton> */}
            <IconButton disabled={viewOnly || item?.approval_status} sx={{ marginTop: '-0.3125rem' }}>
              {/*|| aprGLen */}
              <DeleteIcon onClick={() => handleRemove(item)} />
            </IconButton>
          </Box>
        ))}
      </Grid>
    </Grid>
  );
};

export default InsuranceProvisionalDiagnosis;
