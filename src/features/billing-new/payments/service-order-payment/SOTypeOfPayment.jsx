import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const SOTypeOfPayment = ({ control, watch }) => {
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Type of Payment')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="draft_payment"
            label={t('Draft Payment No.')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="payment_type"
            label={t('Payment Type')}
            defaultValue=""
            //  value={status} changeHandler={(newValue) => setStatus(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          >
            <MenuItem value="">Choose</MenuItem>
            {['Receive']?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="show_time_date"
            label="Edit date and time?"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiDatePicker
            name="receipt_date"
            label={t('Posting Date')}
            readOnly={!watch('show_time_date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="receipt_time"
            label={t('Time')}
            type="time"
            disabled={!watch('show_time_date')}
            required={false}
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

export default SOTypeOfPayment;
