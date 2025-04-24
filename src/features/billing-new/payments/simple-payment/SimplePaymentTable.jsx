import { Box, Checkbox, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { shallowEqual, useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import {
  handleCheckedIdsArr,
  handlePaymentGE,
  handlePaymentInv,
  handleSOPaymentStatus,
} from '../config/BillsPaymentSlice';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { SOUnlinkAdvancePayment } from '../../service-orders/config/ServiceOrderApi';
import { InvPaymentUnlink } from '../../invoices/cash-invoice/config/CashInvoiceApi';

const SimplePaymentTable = ({ tableData, control, watch, setValue, handleViewReceive }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();

  const { id } = useParams();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const { paymentFooterCalc, advanceGrandTotal, checkedIdsArr, singlePaymentObj } = useSelector(
    (state) => state?.BillsPaymentSlice,
    shallowEqual
  );
  const viewOnly = state?.isView;

  const navigate = useNavigate();

  // console.log({ checkedIdsArr, tableData });

  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  // const [selectedRows, setSelectedRows] = useState([]);

  const handleAllocatedAmt = useCallback(
    (newValue, row, index) => {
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
    },
    [dispatch, watch]
  );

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
      } else if (actionId?.section === 'Invoice') {
        const body = {
          branch_receipt_id: singlePaymentObj?.id || '',
          business_unit_id: logedinBusinessunitList[0]?.id,
          invoice_id: actionId?.brach_invoice_id,
          patient_id: actionId?.patient_information?.id,
        };
        dispatch(InvPaymentUnlink(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              handleViewReceive(id);
              setOpenDelete(false);
              // navigate('/billing/receipts');
            }
            setIsConfirm(false);
          });
      }
    }
  }, [isConfirm]);

  const handleNavigate = (row, index) => {
    if (id) {
      navigate(`/billing/invoices/view-invoice/${row?.brach_invoice_id || row?.serivce_order_ids[index]}`, {
        state: {
          isView: true,
          status: 'Approved',
        },
      });
    }
  };

  const tableColums = useMemo(
    () => [
      {
        name: '#',
        sortable: false,
        omit: false,
        width: '7rem',
        selector: (row, index) => (
          <Box className={id ? 'styledLink' : ''} onClick={() => handleNavigate(row)}>
            {`${row?.invoice_number || ''}`}
          </Box>
        ),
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
    ],
    [checkedIdsArr, viewOnly]
  );

  const handlePaidAmt = useCallback(
    (value) => {
      if (value < 0) return;
      dispatch(handleSOPaymentStatus(true));
      setValue('receipt_amount', value);
      if (value <= 0 && advanceGrandTotal > 0) {
        dispatch(handleSOPaymentStatus(false));
        dispatch(
          handlePaymentGE({
            check: 'list',
            listArr: [],
          })
        );
      } else {
        dispatch(handleSOPaymentStatus(true));
      }
      dispatch(
        handlePaymentInv({
          check: 'paymentInvCalc',
          receiptAmt: value || 0,
          selectedIds: checkedIdsArr,
        })
      );
    },
    [dispatch, setValue, advanceGrandTotal]
  );

  const handleRowSelected = useCallback(
    (state) => {
      if (state?.selectedRows?.length > 0) {
        var idsArr = state?.selectedRows?.map((i) => i?.brach_invoice_id);
        dispatch(handleCheckedIdsArr(idsArr));

        dispatch(
          handlePaymentInv({
            check: 'paymentInvCalc',
            receiptAmt: watch('receipt_amount') || 0,
            selectedIds: idsArr,
          })
        );
      }
    },
    [dispatch, watch]
  );

  const isSelectedRows = useCallback(
    (row) => {
      // console.log({ row: row?.id });
      return checkedIdsArr?.includes(row?.brach_invoice_id);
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
          label={watch('payment_type') === 'Receive' ? t('Receipt Amount (SAR)') : t('Paid Amount (SAR)')}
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
