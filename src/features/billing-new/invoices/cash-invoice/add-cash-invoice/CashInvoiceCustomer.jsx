import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleCashInvoiceStatus, handleInvPkgServices } from '../config/CashInvoiceSlice';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';

const CashInvoiceCustomer = ({ control, watch }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { invCustomers, allInvServices, SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const { invoice_edit_date_time } = roleHasPermissionList;

  // console.log(SOInvData);

  const handleInvCustomer = (newValue) => {
    dispatch(handleCashInvoiceStatus(true));
    var list = allInvServices?.filter((i) => i?.bill_type === newValue?.bill_type);
    dispatch(
      handleInvPkgServices({
        check: 'onlyList',
        newList: list,
      })
    );
    var coInsMax = 0;
    var coInsPshare = 0;
    if (newValue?.bill_type === 'Cash') {
      coInsMax = 0;
      coInsPshare = 0;
    }
    if (newValue?.bill_type === 'Credit') {
      coInsMax = SOInvData?.credit_customer_information?.maximum_payable || 0;
      coInsPshare = SOInvData?.credit_customer_information?.patient_share || 0;
    }
    if (newValue?.bill_type === 'Insurance') {
      coInsMax = Number(SOInvData?.visit_information?.patient_max_payable || 0) - Number(SOInvData?.visit_payable || 0);
      coInsPshare = Number(SOInvData?.coinsurance_patient_share || 0);
    }
    dispatch(
      handleInvPkgServices({
        check: 'calc',
        billType: newValue?.bill_type,
        co_ins_max: coInsMax,
        co_ins_patient_share: coInsPshare,
        type: SOInvData?.patient_information?.id_type,
        id,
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
            list={invCustomers || []}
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
            inputValue={`${SOInvData?.cash_invoice_information?.pending_amount || 0}`}
          />
          {/* <Box
            sx={{
              color: 'red',
              fontWeight: 'bold',
            }}
          >
            {`Total Due: ${SOInvData?.cash_invoice_information?.pending_amount || 0}`}
          </Box> */}
        </Grid>
        <Grid item xs={12} marginBottom="6px">
          <MuiCheckBox
            name="show_time_date"
            disabled={
              (SOInvData?.zatca_status_info !== 'Not Reported' && SOInvData?.zatca_status_info) ||
              !invoice_edit_date_time?.edit
            }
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
              dispatch(handleCashInvoiceStatus(true));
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
              dispatch(handleCashInvoiceStatus(true));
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

export default CashInvoiceCustomer;
