import { Box, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handlePaymentInv, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { SOUnlinkAdvancePayment } from '../../service-orders/config/ServiceOrderApi';

const SimplePaymentTable = ({ control, watch, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { paymentPendingInvoiceList, paymentFooterCalc, advanceGrandTotal } = useSelector(
    (state) => state?.BillsPaymentSlice
  );
  const viewOnly = state?.isView;

  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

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

  useEffect(() => {
    if (isConfirm) {
      if (actionId?.section === 'Service Order') {
        const body = {
          service_order_id: actionId?.main_id,
          advance_id: actionId?.advance_id,
          settle_id: actionId?.settle_id,
        };
        dispatch(SOUnlinkAdvancePayment(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setOpenDelete(false);
            }
            setIsConfirm(false);
          });
      }
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '7rem',
      selector: (row) => `${row?.invoice_number}` || '-',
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
    {
      name: 'Action',
      sortable: false,
      omit: !viewOnly,
      cell: (row) => (
        <IconButton
          onClick={() => {
            setActionId(row);
            setOpenDelete(true);
          }}
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  const handlePaidAmt = (value) => {
    var newValue = value;
    if (!newValue || newValue < 0) {
      newValue = 0;
    }

    dispatch(handleSOPaymentStatus(true));
    setValue('receipt_amount', newValue);
    if (newValue <= 0 && advanceGrandTotal > 0) {
      dispatch(handleSOPaymentStatus(false));
    } else {
      dispatch(handleSOPaymentStatus(true));
    }
    dispatch(
      handlePaymentInv({
        check: 'paymentInvCalc',
        receiptAmt: newValue || 0,
        selectedRows,
      })
    );
  };

  const handleRowSelected = React.useCallback(
    (state) => {
      const selectedRowIds = state.selectedRows.map((row) => row.id);
      setSelectedRows(selectedRowIds);
    },
    [selectedRows, setSelectedRows]
  );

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
            selectableRows
            onSelectedRowsChange={handleRowSelected}
            // selectableRowDisabled={isSelectedRows}
            // clearSelectedRows={toggledClearRows}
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
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
    </>
  );
};

export default SimplePaymentTable;
