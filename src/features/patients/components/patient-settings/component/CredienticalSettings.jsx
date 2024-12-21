import { Add } from '@mui/icons-material';
import { Autocomplete, Box, Button, Grid, TextField } from '@mui/material'
import { t } from 'i18next';
import { useCallback, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleSOFilters } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddUpdateCredienticalSettings from './AddUpdateCredienticalSettings';
import { debounceFunc } from 'src/constants/helper';
import CredentialSettingsTable from './CredentialSettingsTable';

const CredienticalSettings = () => {
  const [show, setShow] = useState(false)
  const searchRef = useRef(); 
  const handleSearchChange = useCallback(
      debounceFunc((newValue) => {
        searchRef.current = newValue;
      }, 1000),
      []
    );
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
            // control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    );
  return (
    <>
      {show ? <AddUpdateCredienticalSettings setShow={setShow} /> : (
        <>
          <TitleWrapper>
            <HeadTitle></HeadTitle>
            <Wrapper>
              <Button
                size="small"
                variant="outlined"
                sx={{ textTransform: 'capitalize' }}
                startIcon={<Add />}
                onClick={() => setShow(true)}
              >
                {t('new')}
              </Button>
            </Wrapper>
          </TitleWrapper>
          <CredentialSettingsTable
            filters={filters}
            tableData={[]}
          />
        </>
      )}
    </>
  )
}

export default CredienticalSettings