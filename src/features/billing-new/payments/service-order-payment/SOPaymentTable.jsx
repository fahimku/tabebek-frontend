import { Box, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handleSOPaymentStatus, handleSplitPaymentMode } from '../config/BillsPaymentSlice';
import { useLocation, useParams } from 'react-router-dom';
import { getFixedAmount } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { SOUnlinkReceipt } from '../../service-orders/config/ServiceOrderApi';

const SOPaymentTable = ({ control, watch, setValue, tableData, setTableData, totalObj, setTotalObj }) => {
  const dispatch = useDispatch();
  const{id} = useParams()
  const { patientAdvncPaymentList,singleSOPaymentObj } = useSelector((state) => state.BillsPaymentSlice);
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    
    if (isConfirm) {
        const body = {
            "service_order_id": actionId?.id,
              "branch_receipt_id":id,
              "patient_id":singleSOPaymentObj?.patient_id,
              "business_unit_id":singleSOPaymentObj?.business_unit_id
        };
        dispatch(SOUnlinkReceipt(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setOpenDelete(false);
             
            }
            setIsConfirm(false);
          });
    }
  }, [isConfirm]);

  const calcFunc = (arr) => {
    var diffAmt = 0;
    var allowAmt = 0;
    var unallowAmt = 0;
    var x = parseFloat(watch('receipt_amount'));
    arr?.map((item) => {
      var y = parseFloat(item?.allocated);
      if (y >= x) {
        allowAmt = y;
        diffAmt += y - x;
      } else {
        allowAmt = y;
        unallowAmt = x - y;
        diffAmt += 0;
      }
    });
    setTotalObj({
      ...totalObj,
      allowcated_amt: allowAmt,
      unAllowcated_amt: unallowAmt,
      diff_amt: diffAmt,
    });
    setTableData(arr);
  };

  const handleAllocatedAmt = (newValue, row, index) => {
    var arr = [...tableData];
    var x = parseFloat(newValue);
    var y = parseFloat(row?.pending_amount);
    if (x <= y) {
      arr[index].allocated = x;
    } else {
      arr[index].allocated = row?.pending_amount;
    }
    dispatch(handleSOPaymentStatus(true));
    calcFunc(arr);
  };

  const tableColums = [
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '-',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => `SO - ${row?.name}` || '-',
    },
    {
      name: 'Grand Total',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.grand_total) || 0,
    },
    {
      name: 'Outstanding',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.pending_amount) || 0,
    },
    {
      name: 'Allocated',
      sortable: false,
      omit: false,
      selector: (row, index) => row?.allocated || 0,
      //   {
      //   return (
      //     <>
      //       <MuiTextField
      //         label=""
      //         type="number"
      //         disabled={viewOnly || true}
      //         inputValue={Number(getFixedAmount(row?.allocated)).toString()}
      //         changehandler={(newValue) => handleAllocatedAmt(newValue, row, index)}
      //       />
      //     </>
      //   );
      // },
    },
    {
      name: 'Action',
      sortable: false,
      omit: false,
      cell:(row)=>(
        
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
    var newValue = value
    if(!newValue || newValue<0) {
      newValue=0
    }
    var arr = [...tableData];
    var allowAmt = 0;
    var unallowAmt = 0;
    const advanceTotal = patientAdvncPaymentList?.reduce((a, object) => {
      return a + parseFloat(object?.allocate_amount);
    }, 0);
    var x = parseFloat(newValue) + advanceTotal;
    setValue('receipt_amount', newValue);
    arr?.map((item) => {
      var y = parseFloat(item?.pending_amount);
      if (x >= y) {
        item.allocated = y;
        allowAmt += y;
        unallowAmt += x - y;
      } else {
        item.allocated = x;
        allowAmt += x;
        unallowAmt += 0;
      }
    });
    setTotalObj({
      ...totalObj,
      allowcated_amt: allowAmt,
      unAllowcated_amt: unallowAmt,
      diff_amt: 0,
    });
    console.log({ newValue });
    if (newValue <= 0 && advanceTotal > 0) {
      dispatch(handleSOPaymentStatus(false));
    } else {
      dispatch(handleSOPaymentStatus(true));
    }
    setTableData(arr);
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
        <Box sx={inputStyle}>
          <StyledDataTable
            columns={tableColums}
            data={tableData}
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
              inputValue={fNumber(totalObj?.allowcated_amt || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Unallocated Amount"
              disabled={true}
              inputValue={fNumber(totalObj?.unAllowcated_amt || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Difference Amount" disabled={true} inputValue={fNumber(totalObj?.diff_amt || 0)} />
          </Grid>
        </Grid>
      </Grid>
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
    </>
  );
};

export default SOPaymentTable;

const inputStyle = {
  width: '100%',
  fieldset: {
    border: 'none',
  },
};
