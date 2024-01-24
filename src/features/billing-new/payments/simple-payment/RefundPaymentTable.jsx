import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handlePaymentReceiveTable, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';

const RefundPaymentTable = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { refundPaymentsList, paymentFooterCalc } = useSelector((state) => state?.BillsPaymentSlice);
  const viewOnly = state?.isView;

  const handleAllocatedAmt = (newValue, row, index) => {
    dispatch(handleSOPaymentStatus(true));
    var x = parseFloat(newValue);
    var y = parseFloat(row?.unallocated_amount);

    dispatch(
      handlePaymentReceiveTable({
        check: 'allocatedRecvInput',
        newValue: x <= y ? x : row?.unallocated_amount,
        index,
      })
    );

    dispatch(
      handlePaymentReceiveTable({
        check: 'paymentRecvCalcFromAdvance',
        receiptAmt: watch('receipt_amount'),
      })
    );
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      width: '7rem',
      selector: (row) => row?.section_number || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.section || '-',
    },
    {
      name: 'Outstanding',
      sortable: false,
      omit: false,
      selector: (row) => row?.unallocated_amount || 0,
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
              inputValue={Number(getFixedAmount(row?.allocated_amount)).toString()}
              changehandler={(newValue) => handleAllocatedAmt(newValue, row, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.allocated_amount >= 0 || '',
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.allocated_amount || '',
    },
  ];

  const handlePaidAmt = (newValue) => {
    dispatch(handleSOPaymentStatus(true));
    setValue('receipt_amount', Number(getFixedAmount(newValue)).toString());
    dispatch(
      handlePaymentReceiveTable({
        check: 'paymentRecvCalc',
        receiptAmt: newValue > 0 ? newValue : 0,
      })
    );
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="receipt_amount"
          label={t('Pay Amount (SAR)')}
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
            data={refundPaymentsList}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            pointerOnHover
          />
        </Box>
      </Grid>
      <Grid item xs={12}>
        <Box sx={calcWrapper}>
          <Box className="calclbl">
            <Box>Total Allocated Amount</Box>
            <Box className="calcvalue">{fNumber(paymentFooterCalc?.allowcated_amt || 0)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Difference Amount</Box>
            <Box className="calcvalue">{fNumber(paymentFooterCalc?.diff_amt || 0)}</Box>
          </Box>
        </Box>
      </Grid>
    </>
  );
};

export default RefundPaymentTable;
