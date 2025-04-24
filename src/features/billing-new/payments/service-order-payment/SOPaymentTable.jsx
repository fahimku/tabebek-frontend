import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { handlePaymentGE, handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getFixedAmount } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import SOUnLinkPaymentsActions from './SOUnLinkPaymentsActions';

const SOPaymentTable = ({ control, watch, setValue, tableData, setTableData, totalObj, setTotalObj }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { patientAdvncPaymentList, singleSOPaymentObj } = useSelector((state) => state.BillsPaymentSlice);
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const navigate = useNavigate();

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

  const handleNavigate = (row) => {
    if (row?.type === 'Invoice') {
      navigate(`/billing/invoices/view-invoice/${row?.id}`, {
        state: {
          isView: true,
          status: '',
        },
      });
    } else {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: '',
        },
      });
    }
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box className="styledLink" onClick={() => handleNavigate(row)}>
          {row?.name || '-'}
        </Box>
      ),
    },
    // {
    //   name: 'Name',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => `${row?.name}` || '-',
    // },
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
      omit: !viewOnly,
      cell: (row) => <SOUnLinkPaymentsActions row={row} tableData={tableData} setTableData={setTableData} />,
    },
  ];

  const handlePaidAmt = (value) => {
    if (value < 0) return;
    var arr = [...tableData];
    var allowAmt = 0;
    var unallowAmt = 0;
    const advanceTotal = patientAdvncPaymentList?.reduce((a, object) => {
      return a + parseFloat(object?.allocate_amount);
    }, 0);
    var x = parseFloat(value) + advanceTotal;
    setValue('receipt_amount', value);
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
    if (value <= 0 && advanceTotal > 0) {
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
    setTableData(arr);
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="receipt_amount"
          label={t('Receipt Amount (SAR)')}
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
