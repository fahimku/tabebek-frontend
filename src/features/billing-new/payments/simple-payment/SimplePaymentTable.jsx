import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handlePaymentInv, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const SimplePaymentTable = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { paymentPendingInvoiceList, paymentFooterCalc } = useSelector((state) => state?.BillsPaymentSlice);
  const viewOnly = state?.isView;

  const handleAllocatedAmt = (newValue, row, index) => {
    dispatch(handleSOPaymentStatus(true));
    var x = parseFloat(newValue) || 0;
    var y = parseFloat(row?.pending_amount);

    dispatch(
      handlePaymentInv({
        check: 'allocatedInput',
        newValue: x <= y ? newValue || 0 : row?.pending_amount,
        index,
      })
    );

    dispatch(
      handlePaymentInv({
        check: 'paymentCalcFromAdvance',
        receiptAmt: watch('receipt_amount'),
      })
    );
  };

  const tableColums = [
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      width: '7rem',
      selector: (row) => `INV - ${row?.invoice_number}` || '-',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.family_name || ''
        }` || '-',
    },
    {
      name: 'Grand Total',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Outstanding',
      sortable: false,
      omit: false,
      selector: (row) => row?.pending_amount || 0,
    },
    {
      name: 'Allocated',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return (
          <Box
            sx={{
              width: '100%',
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: viewOnly ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              type="number"
              disabled={viewOnly}
              inputValue={row?.paid_amount}
              changehandler={(newValue) => handleAllocatedAmt(newValue, row, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.paid_amount >= 0 || '',
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.paid_amount || '',
    },
  ];

  const handlePaidAmt = (newValue) => {
    dispatch(handleSOPaymentStatus(true));
    setValue('receipt_amount', newValue);
    dispatch(
      handlePaymentInv({
        check: 'paymentInvCalc',
        receiptAmt: newValue || 0,
      })
    );
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="receipt_amount"
          label={t('Paid Amount (SAR)')}
          type="number"
          disabled={viewOnly}
          changehandler={(newValue) => handlePaidAmt(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <Box sx={tableInputStyle}>
          <StyledDataTable
            columns={tableColums}
            data={paymentPendingInvoiceList}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            pointerOnHover
          />
        </Box>
      </Grid>
      <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
      <Grid item xs={12} md={6} lg={4} xl={3}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Allocated Amount"
              disabled={true}
              inputValue={fNumber(paymentFooterCalc?.allowcated_amt || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Unallocated Amount"
              disabled={true}
              inputValue={fNumber(paymentFooterCalc?.unAllowcated_amt || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Difference Amount"
              disabled={true}
              inputValue={fNumber(paymentFooterCalc?.diff_amt || 0)}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SimplePaymentTable;
