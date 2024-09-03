import { Box, Checkbox, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handleCheckedIdsArr, handlePaymentReceiveTable, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const RefundPaymentTable = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { refundPaymentsList, paymentFooterCalc, checkedIdsArr } = useSelector((state) => state?.BillsPaymentSlice);
  const viewOnly = state?.isView;

  console.log({ refundPaymentsList });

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

  // const allocatedDisable = useCallback(
  //   (sID) => {
  //     var isTrue = checkedIdsArr?.find((i) => i === sID);
  //     return isTrue ? false : true;
  //   },
  //   [checkedIdsArr]
  // );

  const secNo = (row) => {
    var section_number = '';
    if (row?.receipt_information) {
      section_number = `REC - ${row?.receipt_information?.receipt_number}`;
    } else if (row?.service_order_information) {
      section_number = `Order - ${row?.service_order_information?.order_number}`;
    } else if (row?.invoice_information) {
      section_number = `INV - ${row?.invoice_information?.invoice_number}`;
    } else if (row?.opening_balance_information) {
      section_number = `${row?.opening_balance_information?.opening_balance_description} - ${row?.opening_balance_information?.opening_balance_id}`;
    } else if (row?.credit_note_information) {
      section_number = `CREDIT - ${row?.credit_note_information?.credit_number}`;
    } else if (row?.transfer_balance_information) {
      const rValue = row?.transfer_balance_information[0];
      const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
      section_number = pName;
    }
    return <CustomTableCell value={section_number || row?.section_number || ''} />;
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      width: '7rem',
      cell: (row) => secNo(row) || '',
      selector: (row) => secNo(row) || '',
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
                // || allocatedDisable(row?.id)
                height: '100%',
              },
            }}
          >
            <MuiTextField
              type="number"
              disabled={viewOnly}
              //  || allocatedDisable(row?.id)
              inputValue={row?.allocated_amount}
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
    setValue('receipt_amount', newValue);
    dispatch(
      handlePaymentReceiveTable({
        check: 'paymentRecvCalc',
        receiptAmt: newValue > 0 ? newValue : 0,
      })
    );
  };

  // const handleRowSelected = useCallback((state) => {
  //   if (state?.selectedRows?.length > 0) {
  //     dispatch(handleCheckedIdsArr(state?.selectedRows?.map((i) => i?.id)));
  //     dispatch(
  //       handlePaymentReceiveTable({
  //         check: 'paymentRecvCalc',
  //         receiptAmt: watch('receipt_amount'),
  //       })
  //     );
  //   }
  // }, []);
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };

  // const isSelectedRows = useCallback(
  //   (row) => {
  //     const isTrue = checkedIdsArr?.find((i) => i === row?.id);
  //     return isTrue;
  //   },
  //   [checkedIdsArr]
  // );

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
            // selectableRows
            // selectableRowSelected={isSelectedRows}
            // onSelectedRowsChange={handleRowSelected}
            // selectableRowsComponent={Checkbox}
            // selectableRowsComponentProps={selectProps}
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

export default RefundPaymentTable;
