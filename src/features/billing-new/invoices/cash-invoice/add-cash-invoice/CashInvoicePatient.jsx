import React from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleCashInvoiceStatus, handleInvPkgServices } from '../config/CashInvoiceSlice';
import { useDispatch } from 'react-redux';

const CashInvoicePatient = ({ control, watch, viewOnly }) => {
  const dispatch = useDispatch();
  const { invBranchWarehouseList } = useSelector((state) => state.CashInvoiceSlice);

  const handleInvDefaultWarehouse = (newValue) => {
    dispatch(handleCashInvoiceStatus(true));
    dispatch(
      handleInvPkgServices({
        check: 'updateListWarehouse',
        value: newValue,
      })
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_id"
            label={t('name')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="bill_type"
            label={t('bill_type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_gender"
            label={t('gender')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_IqamaID"
            label={t('iqama_id_no')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_advance_amount"
            label={t('advance_amt')}
            disabled={true}
            sx={{
              '& .MuiOutlinedInput-input.Mui-disabled': {
                color: 'green',
                WebkitTextFillColor: 'green',
              },
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="due_amount"
            label={t('Due Amount')}
            disabled={true}
            control={control}
            sx={{
              '& .MuiOutlinedInput-input.Mui-disabled': {
                color: 'red',
                WebkitTextFillColor: 'red',
              },
            }}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_country"
            label={t('country')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="staff_id"
            label={t('practitioner')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            inputValue={watch('business_unit_id')?.name}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <MuiAutoComplete
            name="default_warehouse_id"
            label={t('Default Warehouse')}
            disabled={viewOnly}
            list={invBranchWarehouseList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => (option?.code ? `${option?.code || ''} - ${option?.name}` : '')}
            changehandler={(newValue) => handleInvDefaultWarehouse(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default CashInvoicePatient;
