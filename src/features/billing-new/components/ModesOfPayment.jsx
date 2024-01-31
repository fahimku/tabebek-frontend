import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { useDispatch } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { BranchPaymentModes } from '../payments/config/BillsPaymentApi';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { handleSOPaymentStatus, handleSplitPaymentMode } from '../payments/config/BillsPaymentSlice';

const ModesOfPayment = ({ tableData, viewOnly, handleAdded }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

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

  useEffect(() => {
    if (fetchRef.current && !logedinBusinessunitList[0]?.id) return;
    fetchRef.current = true;
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(logedinBusinessunitList[0]?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList(data?.data);
          }
        });
    }
  }, [logedinBusinessunitList[0]?.id]);

  const handleUpdate = (name, newValue, index) => {
    handleAdded();
    if (newValue) {
      dispatch(
        handleSplitPaymentMode({
          check: 'update',
          name,
          index,
          newValue,
        })
      );
    }
  };

  const handleDelete = (index) => {
    handleAdded();
    setValue(`payment_mode_id${index}`, null);
    dispatch(
      handleSplitPaymentMode({
        check: 'del',
        index,
      })
    );
  };

  const tableColums = [
    {
      name: 'Mode',
      sortable: false,
      omit: false,
      cell: (row, index) => (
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
            changehandler={(newValue) => handleUpdate('mode_of_payment', newValue, index)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
      ),
      style: {
        padding: '0',
      },
    },
    {
      name: 'Amount',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box sx={tableCellBoxStyle}>
          <MuiTextField
            type="number"
            disabled={viewOnly}
            inputValue={row?.amount}
            changehandler={(newValue) => handleUpdate('amount', newValue, index)}
          />
        </Box>
      ),
      style: {
        padding: '0',
      },
    },
    {
      name: 'Transaction ID',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box sx={tableCellBoxStyle}>
          <MuiTextField
            label=""
            disabled={viewOnly || row?.mode_of_payment?.type === 'Cash'}
            inputValue={row?.trans_id}
            changehandler={(newValue) => handleUpdate('trans_id', newValue, index)}
          />
        </Box>
      ),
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

  const handleAddMore = useCallback(() => {
    handleAdded();
    dispatch(
      handleSplitPaymentMode({
        check: 'add',
      })
    );
  }, []);

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={tableData || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          noHeader={true}
        />
        {tableData?.length < paymentModeList?.length && (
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
      </Box>
    </>
  );
};

export default ModesOfPayment;
