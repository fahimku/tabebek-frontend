import { Box, CircularProgress, Grid, IconButton, MenuItem, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleClinicalReset, handleFinalDiagonisisCode } from 'src/features/clinical/config/ClinicalSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { GetClinicalFinalDiagosis } from 'src/features/clinical/config/ClinicalApi';

function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

const FinalDiagnosis = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { final_diagnosis, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const { control, handleSubmit, setValue } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = useState('');
  const [codeObj, setCodeObj] = useState(null);
  const [skeletonLoading, setSkeletonLoading] = useState(true);
  const [searchedICDCodeList, setSearchedICDCodeList] = useState([]);
  const loading = open && searchedICDCodeList.length === 0 && search?.length !== 0;

  useEffect(() => {
    if (final_diagnosis.length > 0) {
      return;
    }
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    // dispatch(handleClinicalReset());
    dispatch(GetClinicalFinalDiagosis(aptId)).then(() => {
      setSkeletonLoading(true);
    });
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
    console.log(data);
    setIsDraft(true);
    const body = {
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

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <PatientHistoryBox>
      <Box className="head">{t('Provisional Disagos')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
          <Grid item xs={12} md={4} xl={3}>
            {!skeletonLoading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiAutoComplete
                label={t('Diagonisis Code')}
                name="search"
                disabled={disabledStatus}
                open={open}
                onOpen={() => {
                  console.log('open -->');
                  setOpen(true);
                }}
                onClose={() => {
                  console.log('helo');
                  setOpen(false);
                }}
                isRequired={true}
                rules={{
                  required: true,
                }}
                loading={loading}
                list={searchedICDCodeList}
                getOptionLabel={(option) => option?.code_description || ''}
                inputValue={search}
                onInputChange={(newValue) => setSearch(newValue)}
                value={codeObj}
                changehandler={(newValue) => setCodeObj(newValue)}
                endIcon={loading && <CircularProgress color="inherit" size={20} />}
                control={control}
              />
            )}
          </Grid>
          <Grid item xs={12} md={4} xl={3}>
            {!skeletonLoading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSelect
                disabled={disabledStatus}
                name="status"
                label={t('status')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {['primary', 'secondary'].map((item) => (
                  <MenuItem value={item} key={item}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            )}
          </Grid>
          <Grid item xs={12} md={3}>
            {!skeletonLoading ? (
              <Skeleton variant="text" width="5rem" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
            )}
          </Grid>
          <Grid item xs={12} xl={6}>
            {final_diagnosis?.map((item) => (
              <Box className="listStyle">
                <Typography>{item?.icd_description}</Typography>
                <Typography>{item?.diagnosis_status}</Typography>
                <Box className="btnsStyle">
                  {/* <IconButton>
                <EditIcon />
              </IconButton> */}
                  <IconButton disabled={disabledStatus}>
                    <DeleteIcon onClick={() => handleRemove(item)} />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Box>
    </PatientHistoryBox>
  );
};

export default FinalDiagnosis;
