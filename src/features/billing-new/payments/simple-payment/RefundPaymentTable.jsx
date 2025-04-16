import { Box, Checkbox, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useEffect, useMemo } from 'react';
import { shallowEqual, useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handleCheckedIdsArr, handlePaymentReceiveTable, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const RefundPaymentTable = ({ tableData, control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { paymentFooterCalc, checkedIdsArr } = useSelector((state) => state?.BillsPaymentSlice, shallowEqual);
  const viewOnly = state?.isView;
  const navigate = useNavigate();

  const handleAllocatedAmt = useCallback(
    (newValue, row, index) => {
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
    },
    [dispatch, watch]
  );

  console.log({ tableData });

  const handleNavigate = (row) => {
    navigate(`/billing/receipts/service-order-payment/${row?.receipt_information?.id}`, {
      state: {
        isView: true,
        status: '',
      },
    });
  };

  const secNo = useCallback((row) => {
    console.log({ row });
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
      section_number = `CREDIT - ${row?.credit_note_information?.invoice_number}`;
    } else if (row?.transfer_balance_information) {
      const rValue = row?.transfer_balance_information[0];
      const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
      section_number = pName;
    }
    return (
      <Box className="styledLink" onClick={() => handleNavigate(row)}>
        <CustomTableCell nocolor value={section_number || row?.section_number || ''} />
      </Box>
    );
  }, []);

  const tableColums = useMemo(
    () => [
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
                // disabled={viewOnly || !checkedIdsArr?.includes(row?.id)}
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
    ],
    [checkedIdsArr, viewOnly]
  );

  // console.log({ refundPaymentsList });

  const handlePaidAmt = useCallback(
    (newValue) => {
      dispatch(handleSOPaymentStatus(true));
      setValue('receipt_amount', newValue);
      dispatch(
        handlePaymentReceiveTable({
          check: 'paymentRecvCalc',
          receiptAmt: newValue > 0 ? newValue : 0,
          selectedIds: checkedIdsArr,
        })
      );
    },
    [dispatch, setValue, checkedIdsArr]
  );

  const handleRowSelected = useCallback(
    (state) => {
      // if (state?.selectedRows?.length > 0) {
      var idsArr = state?.selectedRows?.map((i) => i?.id);
      dispatch(handleCheckedIdsArr(idsArr));
      dispatch(
        handlePaymentReceiveTable({
          check: 'paymentRecvCalc',
          receiptAmt: watch('receipt_amount'),
          selectedIds: idsArr,
        })
      );
      // }
    },
    [dispatch, watch]
  );

  // console.log({ checkedIdsArr });

  const isSelectedRows = useCallback(
    (row) => {
      // console.log({ row: row?.id });
      return checkedIdsArr?.includes(row?.id);
    },
    [checkedIdsArr]
  );

  // Memoize the props for selectable rows component
  const selectProps = useMemo(
    () => ({
      indeterminate: (isIndeterminate) => isIndeterminate,
      size: 'small',
    }),
    []
  );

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
            data={tableData}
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
              inputValue={paymentFooterCalc?.allowcated_amt || 0}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Difference Amount" disabled={true} inputValue={paymentFooterCalc?.diff_amt || 0} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default RefundPaymentTable;
