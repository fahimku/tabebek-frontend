import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';

const SOPaymentFromTo = ({ watch, control }) => {
  const { state } = useLocation();
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  const viewOnly = state?.isView;

  const ptOption = (option) => (option?.customer_code ? `${option?.customer_code || ''} - ${option?.name || ''}` : '');

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Payment From / To')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {/* for now purpose */}
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="party_type"
            label={t('Party Type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        {/* <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="party_type"
            label={t('Party Type')}
            disabled={viewOnly}
            disableClearable={true}
            list={partyTypeList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => ptOption(option)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}

        <Grid item xs={12} md={6}>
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

        {/* <Grid item xs={12} md={6}>
          <MuiTextField
            name="party_bank_account"
            label={t('Party Bank Account')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}

        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('Patient Name')}
            disabled={true}
            inputValue={`${watch('patient_id')?.patient_mrn || ''} - ${watch('patient_id')?.first_name || ''} ${
              watch('patient_id')?.middle_name || ''
            } ${watch('patient_id')?.family_name || ''} `}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField disabled={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField
            disabled={true}
            label={t('Country')}
            inputValue={watch('patient_id')?.name || watch('patient_id')?.country_information?.name}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField disabled={true} label={t('Phone')} inputValue={watch('patient_id')?.phone} />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField
            disabled={true}
            inputValue={(watch('patient_id')?.advance_amount || 0).toFixed(2) || 0}
            label={t('Advance Amount')}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField
            disabled={true}
            inputValue={(watch('patient_id')?.due_amount || 0).toFixed(2) || 0}
            label={t('Due Amount')}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SOPaymentFromTo;

const partyTypeList = ['Customer'];
// , 'Vendor', 'Employee'
