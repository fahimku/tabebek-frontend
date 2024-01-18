import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation } from 'react-router-dom';
import PatientInfo from './PatientInfo';

const SOPaymentFromToCollapse = ({ watch, control }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Payment From / To')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiAutoComplete
            name="party_type"
            label={t('Party Type')}
            disabled={viewOnly}
            list={partyTypeList}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => {
              return option || partyTypeList[0] || '';
            }}
            //   value={vat}
            //   changehandler={(newValue) => setVat(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            name="party_name"
            label={t('Party')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            name="party_bank_account"
            label={t('Party Bank Account')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <PatientInfo watch={watch} control={control} />
      </Grid>
    </>
  );
};

export default SOPaymentFromToCollapse;

const partyTypeList = ['Customer'];
// , 'Vendor', 'Employee'
