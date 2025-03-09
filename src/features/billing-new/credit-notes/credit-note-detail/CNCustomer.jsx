import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';
import { handleCNStatus, handleCNPkgServices } from '../config/CreditNoteSlice';

const CNCustomer = ({ control, watch }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { cnCustomers, allCNServices, creditNoteData } = useSelector((state) => state.CreditNoteSlice);

  // console.log(creditNoteData);

  const handleInvCustomer = (newValue) => {
    dispatch(handleCNStatus(true));
    var list = allCNServices?.filter((i) => i?.bill_type === newValue?.bill_type);
    dispatch(
      handleCNPkgServices({
        check: 'onlyList',
        newList: list,
      })
    );
    dispatch(
      handleCNPkgServices({
        check: 'calc',
        c_id: creditNoteData?.patient_information?.country_id,
        billType: newValue?.bill_type,
        co_ins_max: watch('customer_id')?.patient_credit_information?.maximum_payable,
        co_ins_patient_share: watch('customer_id')?.patient_credit_information?.patient_share,
        type: creditNoteData?.patient_information?.id_type,
      })
    );
  };
  // console.log(watch('customer_id'));

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('customer')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} lg={6}>
          <MuiAutoComplete
            name="customer_id"
            label={t('name')}
            disableClearable={true}
            disabled={viewOnly}
            list={cnCustomers || []}
            isOptionEqualToValue={(option, value) => option?.customer_id === value?.customer_id}
            getOptionLabel={(option) => option?.customer_information?.name || ''}
            changehandler={(newValue) => handleInvCustomer(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          lg={6}
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <MuiTextField
            name="total_due"
            label={t('Total Due')}
            type="number"
            disabled={true}
            inputValue={`${creditNoteData?.cash_invoice_information?.pending_amount || 0}`}
          />
          {/* <Box
            sx={{
              color: 'red',
              fontWeight: 'bold',
            }}
          >
            {`Total Due: ${creditNoteData?.cash_invoice_information?.pending_amount || 0}`}
          </Box> */}
        </Grid>
        <Grid item xs={12} marginBottom="6px">
          <MuiCheckBox
            name="show_time_date"
            disabled={creditNoteData?.zatca_status_info !== 'Not Reported' && creditNoteData?.zatca_status_info}
            label={t('edit_date_and_time')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} lg={6}>
          <MuiDatePicker
            name="invoice_date"
            label={t('date')}
            readOnly={!watch('show_time_date')}
            handleChange={() => {
              dispatch(handleCNStatus(true));
            }}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <MuiTextField
            name="invoice_time"
            label={t('time')}
            type="time"
            disabled={!watch('show_time_date')}
            changehandler={() => {
              dispatch(handleCNStatus(true));
            }}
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

export default CNCustomer;
