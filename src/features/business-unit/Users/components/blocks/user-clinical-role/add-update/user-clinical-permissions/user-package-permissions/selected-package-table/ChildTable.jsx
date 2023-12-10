import { Box } from '@mui/material';
import React, { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { TableTextField } from 'src/features/Inventory/styles';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleSelectedRolePackages } from 'src/features/business-unit/Users/config/UsersSlice';

const ChildTable = ({ selectedItem }) => {
  const dispatch = useDispatch();

  const handlePrice = useCallback((e, index, row) => {
    const { value } = e.target;
    var val = parseFloat(value);
    dispatch(
      handleSelectedRolePackages({
        check: 'price',
        index,
        disc: row?.discount,
        newValue: val,
        pkgId: selectedItem?.id,
      })
    );
  }, []);

  const handleDiscount = useCallback((e, index, row) => {
    const { value } = e.target;
    var val = parseFloat(value);
    var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;
    var qty = row?.quantity || row?.service_information?.quantity;

    if (val > 100) toast.warn('Cannot exceed 100.');
    else if (val > maxDisc) toast.warn(`Maximum discount limit is ${maxDisc}%.`);
    else {
      dispatch(
        handleSelectedRolePackages({
          check: 'disc',
          index,
          newValue: val,
          price: row?.price,
          quantity: qty,
          pkgId: selectedItem?.id,
        })
      );
    }
  }, []);

  const handleDiscAmount = useCallback((e, index, row) => {
    const { value } = e.target;
    var val = parseFloat(value);
    var qty = row?.quantity || row?.service_information?.quantity;
    var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;
    var maxDiscAmt = getDiscountAmount(maxDisc, qty, row?.price);

    if (val > maxDiscAmt) toast.warn(`Maximum discount amount limit is SAR.${maxDiscAmt}.`);
    else {
      dispatch(
        handleSelectedRolePackages({
          check: 'discAmt',
          index,
          newValue: val,
          price: row?.price,
          quantity: qty,
          pkgId: selectedItem?.id,
        })
      );
    }
  }, []);

  const handleQuantity = useCallback((e, index, row) => {
    const { value } = e.target;
    var val = parseFloat(value);
    dispatch(
      handleSelectedRolePackages({
        check: 'qty',
        index,
        newValue: val,
        disc: row?.discount,
        price: row?.price,
        pkgId: selectedItem?.id,
      })
    );
  }, []);

  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => (row?.service_code ? row?.service_code : row?.service_information?.service_code || '-'),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.service_description_english
          ? row?.service_description_english
          : row?.service_information?.service_description_english || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={row?.quantity || row?.service_information?.quantity}
          onChange={(e) => handleQuantity(e, index, row)}
        />
      ),
      selector: (row) => row?.quantity || row?.service_information?.quantity,
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      // cell: (row, index) => (
      //   <TableTextField
      //     size="small"
      //     type="number"
      //     value={Number(getFixedAmount(row?.price)).toString()}
      //     onChange={(e) => handlePrice(e, index, row)}
      //   />
      // ),
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Max. Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.max_discount ? row?.max_discount : row?.service_information?.max_discount || 0),
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.discount)).toString()}
          onChange={(e) => handleDiscount(e, index, row)}
        />
      ),
      selector: (row) => row?.discount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.discount_amount)).toString()}
          onChange={(e) => handleDiscAmount(e, index, row)}
        />
      ),
      selector: (row) => row?.discount_amount,
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];

  const handleRowSelected = useCallback((state) => {
    dispatch(
      handleSelectedRolePackages({
        check: 'checkedList',
        newList: state.selectedRows,
      })
    );
  }, []);

  return (
    <Box
      sx={{
        margin: '1rem',
        border: (t) => `1px solid ${t.palette.gray.light}`,
        borderRadius: '10px',
      }}
    >
      <DataTable
        columns={tableColums}
        data={selectedItem?.services}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        customStyles={customStyles}
      />
    </Box>
  );
};

export default ChildTable;
