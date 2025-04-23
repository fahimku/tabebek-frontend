import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Box, IconButton } from '@mui/material';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { BranchPaymentModes } from '../config/BillsPaymentApi';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { handlePaymentGE, handleSplitPaymentMode } from '../config/BillsPaymentSlice';
import { getFixedAmount } from 'src/constants/helper';

const PaymentMode = ({ parentWatch, handleAdded }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const location = useLocation();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { control, setValue, watch } = useForm();

  const buID = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;
  const viewOnly = location?.state?.isView;
  var isReceiptPath = location?.pathname?.split('/')[1];

  const [paymentModeList, setPaymentModeList] = useState([]);

  const tableCellBoxStyle = {
    width: '100%',
    paddingTop: '5px',
    ':hover': {
      border: viewOnly ? '' : '.3px solid #c5c5c5',
      height: '100%',
      width: '100%',
    },
  };

  const handleLedgerCalc = () => {
    if (parentWatch('payment_type') === 'Receive') {
      dispatch(
        handlePaymentGE({
          name: 'receive_ledger',
          defaultAccList: parentWatch('party_name')?.account_information,
        })
      );
    }
    if (parentWatch('payment_type') === 'Pay') {
      dispatch(
        handlePaymentGE({
          name: 'pay_ledger',
          defaultAccList: parentWatch('party_name')?.account_information,
        })
      );
    }
  };

  const handleOpen = () => {
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(buID))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList(data?.data);
          }
        });
    }
  };

  const handleUpdate = (name, newValue, index) => {
    if (newValue < 0) return;
    handleAdded(true);
    dispatch(
      handleSplitPaymentMode({
        check: 'update',
        name,
        index,
        newValue,
      })
    );
    if (name == 'mode_of_payment') {
      handleLedgerCalc();
    }
  };

  const handleMouseOut = () => {
    handleLedgerCalc();
  };

  const handleDelete = (index) => {
    handleAdded(true);
    setValue(`payment_mode_id${index}`, null);
    dispatch(
      handleSplitPaymentMode({
        check: 'del',
        index,
      })
    );
    handleLedgerCalc();
  };

  const tableColums = [
    {
      name: 'Mode',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        setValue(`payment_mode_id${index}`, row?.mode_of_payment);
        return (
          <Box sx={tableCellBoxStyle}>
            <MuiAutoComplete
              name={`payment_mode_id${index}`}
              label=""
              disabled={viewOnly}
              disableClearable={true}
              list={paymentModeList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.mode || ''}
              value={row?.mode_of_payment}
              changehandler={(newValue) => {
                handleUpdate('mode_of_payment', newValue, index);
                if (newValue?.mode === 'Cash') {
                  handleUpdate('trans_id', '', index);
                }
              }}
              onOpen={() => handleOpen()}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Box>
        );
      },
      style: {
        padding: '0',
      },
    },
    {
      name: 'Amount',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        setValue(`amount${index}`, Number(getFixedAmount(row?.amount)).toString());
        return (
          <Box sx={tableCellBoxStyle}>
            <MuiTextField
              name={`amount${index}`}
              type="number"
              disabled={viewOnly}
              inputValue={Number(getFixedAmount(row?.amount)).toString()}
              changehandler={(newValue) => handleUpdate('amount', newValue, index)}
              handleBlur={(newValue) => handleMouseOut('amount', newValue, index)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Box>
        );
      },
      style: {
        padding: '0',
      },
    },
    {
      name: 'Transaction ID',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        setValue(`trans_id${index}`, row?.trans_id);
        return (
          <Box sx={tableCellBoxStyle}>
            <MuiTextField
              name={`trans_id${index}`}
              label=""
              disabled={(isReceiptPath !== 'receipts' && viewOnly) || row?.mode_of_payment?.type === 'Cash'}
              inputValue={row?.trans_id}
              changehandler={(newValue) => handleUpdate('trans_id', newValue, index)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Box>
        );
      },
      style: {
        padding: '0',
      },
    },
    {
      name: 'Action',
      cell: (_, index) =>
        !viewOnly && (
          <IconButton onClick={() => handleDelete(index)}>
            <DeleteIcon />
          </IconButton>
        ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddMore = () => {
    handleAdded(true);
    dispatch(
      handleSplitPaymentMode({
        check: 'add',
      })
    );
  };

  return (
    <>
      <Box sx={tableInputStyle}>
        {/* {tableData?.length > 0 && ( */}
        <StyledDataTable
          title=""
          columns={tableColums}
          data={splitPaymentJson || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          noHeader={true}
        />
        {/* )} */}
        {/* {tableData?.length < paymentModeList?.length && !viewOnly && ( */}
        {!viewOnly && (
          <Box mt={1}>
            <MuiSubmitBtn
              variant="text"
              width="5rem"
              height="2rem"
              marginLeft="0"
              text="add"
              startIcon={<AddIcon />}
              onClick={() => handleAddMore()}
            />
          </Box>
        )}
        {/* )} */}
      </Box>
    </>
  );
};

export default PaymentMode;
