import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { TableTextField } from 'src/features/Inventory/styles';
import {
  handleInvActivityLogs,
  handleInvoiceStatus,
  handleInvoiceTable,
} from 'src/features/billing/config/BillingSlice';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import { customStyles } from '../invoice-table/InvoiceTable';

const InvoiceServiceTable = ({ data, setCreditAmt }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logPurposeObj } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty, invoice_service_description, invoice_service_discount, invoice_service_delete } =
    roleHasPermissionList;

  const { maximum_discount_percentage } = userData;

  const handleQty = (e, index) => {
    const { value } = e.target;

    dispatch(
      handleInvoiceTable({
        check: 'qty',
        index,
        newValue: value,
      })
    );

    dispatch(handleInvoiceStatus(true));
    dispatch(
      handleInvActivityLogs({
        check: 'addUpdate',
        id: `qty_${index}`,
        newLog: `Changed service ${logPurposeObj?.services[index]?.service_code} value of Qty from ${logPurposeObj?.services[index]?.quantity} to ${value}`,
      })
    );
    dispatch(
      handleInvoiceTable({
        check: 'cashEdit',
      })
    );
  };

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
        handleInvoiceTable({
          check: 'disc',
          index,
          newValue: value,
          item,
        })
      );
    }
    dispatch(
      handleInvActivityLogs({
        check: 'addUpdate',
        id: `disc_${index}`,
        newLog: `Changed service ${logPurposeObj?.services[index]?.service_code} value of discount(%) from ${logPurposeObj?.services[index]?.discount} to ${value}`,
      })
    );

    dispatch(
      handleInvoiceTable({
        check: 'cashEdit',
      })
    );

    setCreditAmt(0);
    dispatch(handleInvoiceStatus(true));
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
        handleInvoiceTable({
          check: 'discAmt',
          index,
          newValue: value,
          item,
        })
      );
    }
    dispatch(
      handleInvActivityLogs({
        check: 'addUpdate',
        id: `disc_amt_${index}`,
        newLog: `Changed service ${logPurposeObj?.services[index]?.service_code} value of discount(amt) from ${logPurposeObj?.services[index]?.discount_amount} to ${value}`,
      })
    );
    dispatch(
      handleInvoiceTable({
        check: 'cashEdit',
      })
    );

    setCreditAmt(0);
    dispatch(handleInvoiceStatus(true));
  };

  const handleDelService = (row) => {
    if (invoice_service_delete?.delete) {
      dispatch(
        handleInvoiceTable({
          check: 'del',
          item: row,
        })
      );
      dispatch(
        handleInvoiceTable({
          check: 'cashEdit',
        })
      );
      dispatch(handleInvoiceStatus(true));
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `delete_${row?.newId}`,
          newLog: `service ${row?.service_code} Deleted.`,
        })
      );
    }
  };

  const handleDiscDisable = (item) => {
    var itemDiscAmt = item?.max_discount === null ? 0 : parseInt(item?.max_discount);
    if (
      itemDiscAmt <= 0 ||
      parseInt(maximum_discount_percentage) <= 0 ||
      item?.quantity === '' ||
      !invoice_service_discount?.add ||
      !invoice_service_discount?.edit
    ) {
      return true;
    } else {
      return false;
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
      name: 'code',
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
      name: 'Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={parseInt(row?.quantity)}
          disabled={!invoice_service_qty?.add || !invoice_service_qty?.edit}
          sx={{
            '.MuiOutlinedInput-root': {
              backgroundColor: (t) =>
                !invoice_service_qty?.add || !invoice_service_qty?.edit ? t.palette.grey[300] : '',
            },
          }}
          // value={Number(getFixedAmount(row?.quantity)).toString()}
          onChange={(e) => handleQty(e, index, row)}
          // onBlur={(e) => handleQtyBlur(e, index)}
        />
      ),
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
          isdisable={handleDiscDisable(row)}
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
          isdisable={handleDiscDisable(row)}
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
        customStyles={customStyles}
      />
    </>
  );
};

export default InvoiceServiceTable;

// const handleDiscAmtDisable = (item) => {
//   var itemDiscAmt = item?.max_discount === null ? 0 : parseInt(item?.max_discount);
//   var serviceMaxDiscAmt = Math.round((itemDiscAmt * parseInt(item?.gross_amount)) / 100);

//   if (serviceMaxDiscAmt <= 0 || parseInt(maximum_discount_percentage) <= 0) {
//     return true;
//   } else {
//     return false;
//   }
// };

// const handleQtyBlur = (e, index) => {
//   const { value } = e.target;
//   if (value === '') {
//     dispatch(
//       handleInvoiceTable({
//         check: 'qty',
//         index,
//         newValue: 1,
//       })
//     );
//     dispatch(
//       handleInvoiceTable({
//         check: 'cashEdit',
//       })
//     );
//     dispatch(handleInvoiceStatus(true));
//     dispatch(
//       handleInvActivityLogs({
//         id: `qty_${index}`,
//         newLog: `Changed service ${logPurposeObj?.services[index]?.service_code} value of Qty from ${logPurposeObj?.services[index]?.quantity} to 1`,
//       })
//     );
//   }
// };
