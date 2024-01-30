import { Box, CircularProgress, Grid, IconButton, MenuItem, Skeleton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import { handleDiagonisisCode } from 'src/features/clinical/config/ClinicalSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchICDCode } from 'src/services/shared/SharedApi';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';

function sleep(delay = 0) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}

const Diagonisiscode = ({ skeletonLoading, setIsDraft }) => {
  const dispatch = useDispatch();
  const { provisional_diagnosis, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { control, handleSubmit, setValue } = useForm({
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

  return (
    <PatientHistoryBox>
      <Box className="head">{t('Provisional Diagonisis')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCode)}>
          <Grid item xs={12} md={4} xl={3}>
            {skeletonLoading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiAutoComplete
                disabled={disabledStatus}
                label={t('Diagonisis Code')}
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
                changehandler={(newValue) => setCodeObj(newValue)}
                endIcon={loading && <CircularProgress color="inherit" size={20} />}
              />
            )}
          </Grid>
          <Grid item xs={12} md={4} xl={3}>
            {skeletonLoading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSelect
                disabled={disabledStatus}
                name="status"
                label={t('status')}
                required={true}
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
            {skeletonLoading ? (
              <Skeleton variant="text" width="5rem" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
            )}
          </Grid>
          <Grid item xs={12} xl={6}>
            {provisional_diagnosis?.map((item) => (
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

export default Diagonisiscode;
