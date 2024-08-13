import { Box, IconButton } from '@mui/material';
import React from 'react';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handlePackageSingleServices } from '../../config/PackagesSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const AssignedServiceToPackageTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue < 0 || newValue > 100) return;
    // if (newValue <= (item?.max_discount || 0)) {
    dispatch(
      handlePackageSingleServices({
        check: 'discount',
        newValue: newValue,
        index,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    // }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue < 0 || newValue > item?.net_amount) return;
    // if (newValue <= (item?.max_discount_amount || 0)) {
    dispatch(
      handlePackageSingleServices({
        check: 'amount',
        newValue,
        index,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: true,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount amount is ${item?.max_discount_amount || 0}`);
    // }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handlePrice = (item, index, newValue) => {
    if (newValue < 0) return;

    dispatch(
      handlePackageSingleServices({
        check: 'price',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleQty = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handlePackageSingleServices({
        check: 'quantity',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleDeleteRow = (row) => {
    dispatch(
      handlePackageSingleServices({
        check: 'delete',
        actionId: row?.id,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code || ''}` || '-',
    },
    {
      name: 'Description',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          disabled={true}
          inputValue={row?.price}
          changehandler={(newValue) => handlePrice(row, index, newValue)}
        />
      ),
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
      selector: (row) => row?.net_amount || 0,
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
      <Box sx={tableInputStyle}>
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
