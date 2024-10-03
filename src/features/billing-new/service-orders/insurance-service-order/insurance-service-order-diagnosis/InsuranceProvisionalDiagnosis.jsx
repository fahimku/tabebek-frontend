import { Box, CircularProgress, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { handleInsSOSelectedItems, handleInsuranceProvisionalDiagnosis } from '../config/ServiceOrderInsuranceSlice';
import { toast } from 'react-toastify';
import { GetNphiesGiveLists } from 'src/features/patients/config/PatientApi';

function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

const InsuranceProvisionalDiagnosis = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { nphiesRelatedLists, diagnosisTypeList } = useSelector((state) => state.PatientSlice);
  const { provisionalDiagnosisArr, insSelectedItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { control, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = useState('');
  const [codeObj, setCodeObj] = useState(null);
  const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
  const loading = open && searchedICDCodeList.length === 0 && search?.length !== 0;

  console.log({ provisionalDiagnosisArr });

  const handleRemove = (deleteItem) => {
    dispatch(handleInsuranceProvisionalDiagnosis({ check: 'remove', value: deleteItem }));
    const newArr = insSelectedItems.map((value) => {
      const obj = { ...value };
      obj.provisionalDiagnosis =
        !value?.provisionalDiagnosis || value?.provisionalDiagnosis.length === 0
          ? []
          : value?.provisionalDiagnosis.filter((item) => {
              return deleteItem.code_description !== item;
            });
      return obj;
    });
    dispatch(handleInsSOSelectedItems({ value: newArr, check: 'provisionalDiagnosisRemoveItem' }));

    console.log('deleteItem', deleteItem);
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

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (nphiesRelatedLists?.length === 0) dispatch(GetNphiesGiveLists(''));
  }, []);
  console.log(nphiesRelatedLists);

  const handleCode = (data) => {
    console.log(data);
    if (!codeObj || !data.status) {
      return toast.warn('please fill all fields.');
    }
    const value = {
      icd_code: codeObj?.icd_code,
      icd_description: codeObj?.icd_description,
      code_description: codeObj?.code_description,
      status: data?.status,
      type: data?.status === 'Principal Diagnosis' ? 'Primary' : 'Secondary',
      section: 'Global',
    };
    dispatch(handleInsuranceProvisionalDiagnosis({ check: 'add', value }));
    setCodeObj(null);
    setSearch('');
    setValue('');
    reset();
  };

  const checkIsEnable = (option) => {
    return option?.code === 'principal' && provisionalDiagnosisArr.some((v) => v.code === 'principal');
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t('provisional_diagnosis')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
          <Grid item xs={12} md={4} xl={3}>
            <MuiAutoComplete
              label={t('diagnosis_code')}
              name="search"
              open={open}
              onOpen={() => {
                setOpen(true);
              }}
              onClose={() => {
                setOpen(false);
              }}
              loading={loading}
              list={searchedICDCodeList}
              getOptionLabel={(option) => option?.code_description || ''}
              inputValue={search}
              onInputChange={(newValue) => setSearch(newValue)}
              value={codeObj}
              isRequired={true}
              rules={{
                required: true,
              }}
              changehandler={(newValue) => setCodeObj(newValue)}
              endIcon={loading && <CircularProgress color="inherit" size={20} />}
            />
          </Grid>
          <Grid item xs={12} md={4} xl={3}>
            <MuiAutoComplete
              name="status"
              label={t('Diagnosis Type')}
              getOptionDisabled={(option) => checkIsEnable(option)}
              list={diagnosisTypeList}
              getOptionLabel={(option) => option?.value || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn text={t('add')} width="5rem" />
          </Grid>
          <Grid item xs={12} xl={6}>
            {provisionalDiagnosisArr?.map((item, i) => (
              <Box
                sx={{
                  bgcolor: '#eaecf1',
                  display: 'flex',
                  maxWidth: '900px',
                  width: '100%',
                  justifyContent: 'space-between',
                  borderRadius: '0.3125rem',
                  p: '.5rem',
                  pb: '.2rem',
                  mb: i === provisionalDiagnosisArr.length ? '0' : '.2rem',
                }}
              >
                <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.status || ''} `}</Typography>

                {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                <IconButton sx={{ marginTop: '-0.3125rem' }}>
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

export default InsuranceProvisionalDiagnosis;
