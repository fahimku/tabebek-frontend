import { Add } from '@mui/icons-material';
import {  Button, Grid,  } from '@mui/material'
import { t } from 'i18next';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddUpdateCredienticalSettings from './AddUpdateCredienticalSettings';
import { debounceFunc } from 'src/constants/helper';
import CredentialSettingsTable from './CredentialSettingsTable';
import { useParams } from 'react-router-dom';
import { GetCredentialPatient } from 'src/features/patients/config/PatientApi';
import { handleCredentialPatient } from 'src/features/patients/config/PatientSlice';
import { useForm } from 'react-hook-form';

const CredienticalSettings = () => {
  const dispatch = useDispatch()
  const { credentialpatients, } = useSelector(state => state.PatientSlice);
  console.log(credentialpatients)
  const { control, watch } = useForm({
    defaultValues: {
      search:''
    }
  })
  
  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);
  const {id} = useParams()
  const searchRef = useRef(); 
  const handleSearchChange = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
    }, 1000),
    []
  );
  
  useEffect(() => {
    if (id) {
      const body = { patient_id: id };
      dispatch(GetCredentialPatient(body));
    }
  }, [dispatch, id]);

  useEffect(() => {
    const searchValue = watch("search")?.trim()?.toLowerCase() || "";

    if (searchValue) {
      const filteredData = credentialpatients.filter((item) =>
        item?.user_information?.name?.toLowerCase().includes(searchValue)
      );
      setData(filteredData);
    } else {
      setData(credentialpatients || []);
    }
  }, [watch("search"), credentialpatients]);


   
  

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
      {show ? <AddUpdateCredienticalSettings setShow={setShow}  /> : (
        <>
          <TitleWrapper>
            <HeadTitle></HeadTitle>
            <Wrapper>
              <Button
                size="small"
                variant="outlined"
                sx={{ textTransform: 'capitalize' }}
                startIcon={<Add />}
                onClick={() => {
                  setShow(true);
                  dispatch(handleCredentialPatient(null))
                }}
              >
                {t('new')}
              </Button>
            </Wrapper>
          </TitleWrapper>
          <CredentialSettingsTable
            filters={filters}
            tableData={data}
            setShow={setShow}
          />
        </>
      )}
    </>
  )
}

export default CredienticalSettings