import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { TableTextField } from 'src/features/Inventory/styles';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import { customStyles } from '../../blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleCreateInvTable } from '../config/CreateInvoiceSlice';
import { useState } from 'react';

const CreateInsuranceServiceTable = ({ data, setCreditAmt }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { invoiceDataObj } = useSelector((state) => state.CreateInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_service_description, invoice_service_delete } = roleHasPermissionList;
  const { maximum_discount_percentage } = userData;
  // console.log(invoiceDataObj);

  // const handleQty = (e, index) => {
  //   const { value } = e.target;

  //   dispatch(
  //     handleCreateInvTable({
  //       check: 'qty',
  //       index,
  //       newValue: value,
  //     })
  //   );

  //   dispatch(
  //     handleCreateInvTable({
  //       check: 'insuranceEdit',
  //     })
  //   );
  // };

  const handleDisc = (e, index, item) => {
    const { value } = e.target;
    var val = parseFloat(value);
    var itemDisc = item?.dummyDisc;
    var itemDiscAmt = parseFloat(item?.max_discount === null ? 0 : item?.max_discount);
    var totalDisc = parseFloat(itemDisc) + parseFloat(maximum_discount_percentage);

    if (itemDiscAmt < totalDisc) totalDisc = itemDiscAmt;

    if (val > 100) toast.warn('less than or equal to 100.');
    else if (val > totalDisc) toast.warn(`Maximum discount limit is ${totalDisc}%.`);
    else {
      dispatch(
        handleCreateInvTable({
          check: 'disc',
          index,
          newValue: value,
          item,
        })
      );
    }

    dispatch(
      handleCreateInvTable({
        check: 'insuranceEdit',
      })
    );

    setCreditAmt(0);
  };

  const handleDiscAmt = (e, index, item) => {
    const { value } = e.target;

    let val = parseFloat(value);
    var maxDicPercent = parseFloat(maximum_discount_percentage);
    var itemDiscAmt = parseFloat(item?.max_discount === null ? 0 : item?.max_discount);
    var itemDummyDiscAmt = parseFloat(item?.dummyDiscAmt > 0 ? item?.dummyDiscAmt : 0);
    var gAmt = parseFloat(item?.gross_amount);

    var serviceMaxDiscAmt = (itemDiscAmt * gAmt) / 100;
    var singleServiceDiscountAmt = (itemDummyDiscAmt * gAmt) / 100;
    var maxDiscountAmt = (maxDicPercent * gAmt) / 100;
    var total_disc_amt = singleServiceDiscountAmt + maxDiscountAmt;

    if (serviceMaxDiscAmt < total_disc_amt) total_disc_amt = serviceMaxDiscAmt;

    // if (val > gAmt) toast.warn('Select Less than Gross');
    if (val > total_disc_amt) toast.warn(`Maximum discount amount limit is SAR.${total_disc_amt}.`);
    else {
      dispatch(
        handleCreateInvTable({
          check: 'discAmt',
          index,
          newValue: value,
          item,
        })
      );
    }
    dispatch(
      handleCreateInvTable({
        check: 'insuranceEdit',
      })
    );

    setCreditAmt(0);
  };

  const handleDelService = (row) => {
    if (invoice_service_delete?.delete) {
      dispatch(
        handleCreateInvTable({
          check: 'del',
          item: row,
        })
      );
      dispatch(
        handleCreateInvTable({
          check: 'insuranceEdit',
        })
      );
    }
  };

  const handleDiscDisable = (item) => {
    var itemDiscAmt = item?.max_discount === null ? 0 : parseInt(item?.max_discount);
    if (itemDiscAmt <= 0 || parseInt(maximum_discount_percentage) <= 0 || item?.quantity === '') {
      return true;
    } else {
      return false;
    }
  };

  const handleApprovalStatus = (status) => {
    if (status === undefined) {
      return 'Pending';
    }
    if (status === 'Completed') {
      return 'Approved';
    } else {
      return status;
    }
  };

  const tableColums = [
    {
      name: 'Sr#',
      sortable: false,
      omit: false,
      width: '6%',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => row?.service_code,
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      fixed: true,
      selector: (row) => row?.service_description_english,
    },
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      fixed: true,
      selector: (row) => row?.approval_no || '-',
    },
    {
      name: 'Approval Status',
      sortable: false,
      omit: false,
      fixed: true,
      selector: (row) => handleApprovalStatus(row?.approval_status),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      // cell: (row, index) => (
      //   <TableTextField
      //     size="small"
      //     disabled={true}
      //     type="number"
      // value={parseInt(row?.quantity)}
      //     onChange={(e) => handleQty(e, index, row)}
      //   />
      // ),
      cell: (row) => row?.quantity,
      selector: (row) => row?.quantity,
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(row?.price) || '-',
    },
    {
      name: 'Gross',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(row?.gross_amount) || '-',
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          disabled={handleDiscDisable(row)}
          sx={{
            '.MuiOutlinedInput-root': {
              backgroundColor: (t) => (handleDiscDisable(row) ? t.palette.grey[300] : ''),
            },
          }}
          value={Number(getFixedAmount(row?.discount)).toString()}
          onChange={(e) => handleDisc(e, index, row)}
        />
      ),
      selector: (row) => row?.discount || '-',
    },
    {
      name: 'Disc.(amt.)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          disabled={handleDiscDisable(row)}
          sx={{
            '.MuiOutlinedInput-root': {
              backgroundColor: (t) => (handleDiscDisable(row) ? t.palette.grey[300] : ''),
            },
          }}
          value={Number(getFixedAmount(row?.discount_amount)).toString()}
          onChange={(e) => handleDiscAmt(e, index, row)}
        />
      ),
      selector: (row) => row?.discount_amount || '-',
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      cell: (row) => row?.tax,
      width: '7%',
      selector: (row) => getFixedAmount(row?.tax) || '-',
    },
    {
      name: 'VAT(amt.)',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(row?.vat_amount) || '-',
    },
    {
      name: 'Net(amt.)',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => getFixedAmount(row?.net_amount) || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <Tooltip placement="left" title={invoice_service_delete?.delete ? 'delete' : "you don't have permission"}>
          <IconButton
            onClick={() => handleDelService(row)}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <DeleteIcon size="small" row={row} />
          </IconButton>
        </Tooltip>
      ),
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];

  const handleRowSelected = React.useCallback((state) => {
    dispatch(
      handleCreateInvTable({
        check: 'checkUnCheckList',
        selectedRows: state.selectedRows,
      })
    );
    dispatch(
      handleCreateInvTable({
        check: 'insuranceEdit',
      })
    );
  }, []);

  const isSelectedRows = (row) => row?.checkbox_status;

  const disabledRows = (row) => (row?.approval_status === 'Completed' ? false : true);

  return (
    <>
      <DataTable
        columns={tableColums}
        data={data}
        // defaultSortFieldId={1}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        selectableRows
        onSelectedRowsChange={handleRowSelected}
        selectableRowSelected={isSelectedRows}
        selectableRowDisabled={disabledRows}
        customStyles={customStyles}
      />
    </>
  );
};

export default CreateInsuranceServiceTable;
