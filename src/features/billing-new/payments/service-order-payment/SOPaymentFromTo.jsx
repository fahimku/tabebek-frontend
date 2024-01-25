import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';

const SOPaymentFromTo = ({ control, watch }) => {
  const { state } = useLocation();
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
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
            disableClearable={true}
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
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            readOnly={true}
            inputValue={`${watch('patient_id')?.patient_mrn || ''} - ${watch('patient_id')?.first_name || ''} ${
              watch('patient_id')?.middle_name || ''
            } ${watch('patient_id')?.family_name || ''} `}
            label={t('Patient Name')}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField readOnly={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField readOnly={true} label={t('Country')} inputValue={watch('patient_id')?.name} />
        </Grid>
        {/* <Grid item xs={12} md={6} lg={4}>
          <MuiTextField readOnly={true} label={t('Gender')} inputValue={watch('patient_id')?.gender} />
        </Grid> */}
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            readOnly={true}
            inputValue={watch('patient_id')?.advance_balance || singleSOPaymentObj?.advance_balance}
            label={t('Advance Amount')}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <MuiTextField
            readOnly={true}
            inputValue={watch('patient_id')?.due_balance || singleSOPaymentObj?.due_balance}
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
