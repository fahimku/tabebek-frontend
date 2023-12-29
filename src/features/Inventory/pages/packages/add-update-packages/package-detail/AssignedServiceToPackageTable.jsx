import { Box, IconButton } from '@mui/material';
import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handlePackageSingleServices } from '../../config/PackagesSlice';

const AssignedServiceToPackageTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue <= (item?.max_discount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'discount',
          newValue: newValue >= 0 ? newValue : 0,
          index,
        })
      );
    } else {
      toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    }
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue <= (item?.max_discount_amount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'amount',
          newValue: newValue,
          index,
        })
      );
    } else {
      toast.warn(`maximum service discount amount is ${item?.max_discount_amount || 0}`);
    }
  };

  const handleQty = (item, index, newValue) => {
    if (newValue % 1 === 0) {
      dispatch(
        handlePackageSingleServices({
          check: 'quantity',
          newValue: newValue,
          index,
          item,
        })
      );
    } else {
      toast.warn('Quantity should be in number');
    }
  };

  const handleDeleteRow = (row) => {
    dispatch(
      handlePackageSingleServices({
        check: 'delete',
        actionId: row?.id,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Nphies',
      sortable: false,
      selector: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Description',
      sortable: false,
      minWidth: '30%',
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || '-',
    },
    {
      name: 'Quantity',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.quantity}
          changehandler={(newValue) => handleQty(row, index, newValue)}
        />
      ),
    },
    {
      name: 'Discount',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.discount}
          changehandler={(newValue) => handleServiceDiscount(row, index, newValue)}
        />
      ),
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.discount_amount}
          changehandler={(newValue) => handleServiceDiscountAmount(row, index, newValue)}
        />
      ),
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleDeleteRow(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box sx={inputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={tableData}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>
    </>
  );
};

export default AssignedServiceToPackageTable;

const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};
