import { Box, CircularProgress, Grid, IconButton, MenuItem, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleDiagonisisCode } from 'src/features/clinical/config/ClinicalSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { debounceFunc } from 'src/constants/helper';
import { GetNphiesGiveLists } from 'src/features/patients/config/PatientApi';

function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

const Diagonisiscode = ({ skeletonLoading, setIsDraft }) => {
  const dispatch = useDispatch();
  const { provisional_diagnosis, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { diagnosisTypeList, nphiesRelatedLists } = useSelector((state) => state.PatientSlice);

  const { control, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [open, setOpen] = React.useState(false);
  const [inputLoading, setInputLoading] = React.useState(false);
  const [search, setSearch] = useState('');
  const [codeObj, setCodeObj] = useState(null);
  const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
  const searchRef = useRef(null);
  const fetchRef = useRef(null);
  const loading = open && searchedICDCodeList.length === 0 && search?.length !== 0;

  const handleRemove = (deleteItem) => {
    dispatch(handleDiagonisisCode({ type: 'remove', title: deleteItem }));
  };

  React.useEffect(() => {
    let active = true;

    if (!loading) {
      return undefined;
    }

    (async () => {
      await sleep(1e3);

      if (active) {
        dispatch(SearchICDCode(search))
          .unwrap()
          .then(({ data: { data } }) => {
            setSearchedICDCodeList(data);
          });
      }
    })();
    return () => {
      active = false;
    };
  }, [loading, search]);

  React.useEffect(() => {
    if (!open) {
      setSearchedICDCodeList([]);
    }
  }, [open]);

  const handleCode = (data) => {
    reset();
    setIsDraft(true);
    const newValue = {
      icd_code: codeObj?.icd_code,
      icd_description: codeObj?.icd_description,
      code_description: codeObj?.code_description,
      status: data?.status,
    };
    dispatch(handleDiagonisisCode({ type: 'add', title: newValue }));
    setCodeObj(null);
    setSearch('');
    setValue('');
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  const handleCodeSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setInputLoading(true);
        return dispatch(SearchICDCode(searchRef.current))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setSearchedICDCodeList(data?.data);
            }
            setInputLoading(false);
          });
      }
    }, 1000),
    []
  );
  const checkIsEnableDT = (option) => {
    return option?.code === 'principal' && provisional_diagnosis?.some((v) => v?.status?.code === 'principal');
  };
  const handleDCode = (newValue) => {
    setCodeObj(newValue);
    setInputLoading(false);
    if (provisional_diagnosis?.length === 0) {
      var sFind = provisional_diagnosis?.find((v) => v?.code === 'principal');
      setValue('status', sFind);
    }
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (nphiesRelatedLists?.length === 0) dispatch(GetNphiesGiveLists(''));
  }, []);

  return (
    <PatientHistoryBox>
      <Box className="head">{t('Provisional Diagonisis')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
          <Grid item xs={12} md={5}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiAutoComplete
                innerRef={searchRef}
                label={t('diagnosis_code')}
                disabled={disabledStatus}
                name="search"
                loading={inputLoading}
                list={searchedICDCodeList}
                getOptionDisabled={(option) => checkIsEnableDT(option)}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.code_description || ''}
                inputValue={search}
                isRequired={true}
                rules={{
                  required: true,
                }}
                control={control}
                onInputChange={(newValue) => {
                  searchRef.current = newValue;
                  setSearch(newValue);
                }}
                handleKeyDown={(e) => handleCodeSearch(e)}
                value={codeObj}
                changehandler={(newValue) => handleDCode(newValue)}
                endIcon={loading && <CircularProgress color="inherit" size={20} />}
              />
            )}
          </Grid>
          <Grid
            item
            xs={12}
            md={5}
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
                disabled={disabledStatus}
                getOptionDisabled={(option) => checkIsEnableDT(option)}
                list={diagnosisTypeList}
                getOptionLabel={(option) => option?.value || ''}
                control={control}
                isRequired={true}
                rules={{
                  required: true,
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={2}>
            <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
          </Grid>
          <Grid item xs={12}>
            {provisional_diagnosis?.map((item, i) => (
              <Box
                sx={{
                  bgcolor: '#eaecf1',
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-between',
                  borderRadius: '0.3125rem',
                  p: '.5rem',
                  pb: '.2rem',
                  mb: i === provisional_diagnosis.length ? '0' : '.2rem',
                }}
              >
                <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status?.value || item?.diagnosis_type || ''} `}</Typography>

                {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                <IconButton disabled={disabledStatus} sx={{ marginTop: '-0.3125rem' }}>
                  {/*|| aprGLen */}
                  <DeleteIcon onClick={() => handleRemove(item)} />
                </IconButton>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Box>
    </PatientHistoryBox>
  );
};

export default Diagonisiscode;
