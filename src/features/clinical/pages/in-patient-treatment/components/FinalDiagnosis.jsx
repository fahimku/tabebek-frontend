import { Box, CircularProgress, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { handleFinalDiagonisisCode } from 'src/features/clinical/config/ClinicalSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { GetClinicalFinalDiagosis } from 'src/features/clinical/config/ClinicalApi';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { debounceFunc } from 'src/constants/helper';
import { GetNphiesGiveLists } from 'src/features/patients/config/PatientApi';

function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

const FinalDiagnosis = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef();
  const searchRef = useRef(null);
  const fetchRef = useRef(null);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { final_diagnosis } = useSelector((state) => state.ClinicalSlice);
  const { diagnosisTypeList, nphiesRelatedLists } = useSelector((state) => state.PatientSlice);

  const { control, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });
  const [inputLoading, setInputLoading] = React.useState(false);

  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = useState('');
  const [codeObj, setCodeObj] = useState(null);
  const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
  const loading = open && searchedICDCodeList.length === 0 && search?.length !== 0;

  useEffect(() => {
    if (final_diagnosis.length > 0) {
      return;
    }
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetClinicalFinalDiagosis(aptId));
  }, []);

  const handleRemove = (deleteItem) => {
    dispatch(handleFinalDiagonisisCode({ type: 'remove', title: deleteItem }));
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
    const body = {
      id: codeObj?.id,
      icd_code: codeObj?.icd_code,
      icd_description: codeObj?.icd_description,
      code_description: codeObj?.code_description,
      status: data?.status,
    };
    if (codeObj?.icd_code) {
      dispatch(handleFinalDiagonisisCode({ type: 'add', title: body }));
      setCodeObj(null);
      setSearch('');
      setValue('status', '');
    }
  };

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
    return option?.code === 'principal' && final_diagnosis?.some((v) => v?.status?.code === 'principal');
  };

  const handleDCode = (newValue) => {
    setCodeObj(newValue);
    setInputLoading(false);
    console.log({ diagnosisTypeList });
    if (final_diagnosis?.length === 0) {
      var sFind = diagnosisTypeList?.find((v) => v?.code === 'principal');
      setValue('status', sFind);
    }
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (nphiesRelatedLists?.length === 0) dispatch(GetNphiesGiveLists(''));
  }, []);

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Final Diagonisis')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12} md={5}>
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
      </Grid>
      <Grid item xs={12} md={5}>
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
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
      </Grid>
      <Grid item xs={12}>
        {final_diagnosis?.map((item, i) => (
          <Box
            sx={{
              bgcolor: '#eaecf1',
              display: 'flex',
              width: '100%',
              justifyContent: 'space-between',
              borderRadius: '0.3125rem',
              p: '.5rem',
              pb: '.2rem',
              mb: i === final_diagnosis?.length ? '0' : '.2rem',
            }}
          >
            <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status?.type || item?.diagnosis_type || item?.type || ''} `}</Typography>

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
  );
};

export default FinalDiagnosis;
