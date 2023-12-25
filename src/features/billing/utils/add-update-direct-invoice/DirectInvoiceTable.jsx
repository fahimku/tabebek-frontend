import React, { useCallback, useMemo, useRef } from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { TableTextField } from 'src/features/Inventory/styles';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import { customStyles } from '../../blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleDirectInvTable } from './config/DirectInvoiceSlice';
import { useParams } from 'react-router-dom';
import { handleInvActivityLogs } from '../../config/BillingSlice';

const DirectInvoiceTable = ({ setCreditAmt, directInvoiceObj }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  // const { directInvoiceObj } = useSelector((state) => state.DirectInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty, invoice_service_description, invoice_service_discount, invoice_service_delete } =
    roleHasPermissionList;
  const { maximum_discount_percentage } = userData;
  // console.log(directInvoiceObj?.services);

  // const [selectedRowsPerPage, setSelectedRowsPerPage] = useState([]);

  const handleQty = (e, index) => {
    const { value } = e.target;

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `qty_${index}`,
          newLog: `Changed service ${directInvoiceObj?.services[index]?.service_code} value of Qty from ${directInvoiceObj?.services[index]?.quantity} to ${value}`,
        })
      );
    }

    dispatch(
      handleDirectInvTable({
        check: 'qty',
        index,
        newValue: value,
      })
    );

    dispatch(
      handleDirectInvTable({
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

    if (val > 100) toast.warn('Cannot exceed 100.');
    else if (val > totalDisc) toast.warn(`Maximum discount limit is ${totalDisc}%.`);
    else {
      dispatch(
        handleDirectInvTable({
          check: 'disc',
          index,
          newValue: value,
          item,
        })
      );
    }

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `disc_${index}`,
          newLog: `Changed service ${directInvoiceObj?.services[index]?.service_code} value of discount(%) from ${directInvoiceObj?.services[index]?.discount} to ${value}`,
        })
      );
    }

    dispatch(
      handleDirectInvTable({
        check: 'cashEdit',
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
        handleDirectInvTable({
          check: 'discAmt',
          index,
          newValue: value,
          item,
        })
      );
    }

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `disc_amt_${index}`,
          newLog: `Changed service ${directInvoiceObj?.services[index]?.service_code} value of discount(amt) from ${directInvoiceObj?.services[index]?.discount_amount} to ${value}`,
        })
      );
    }
    dispatch(
      handleDirectInvTable({
        check: 'cashEdit',
      })
    );

    setCreditAmt(0);
  };

  const handleDelService = (row) => {
    if (invoice_service_delete?.delete) {
      dispatch(
        handleDirectInvTable({
          check: 'del',
          item: row,
        })
      );
      dispatch(
        handleDirectInvTable({
          check: 'cashEdit',
        })
      );

      if (id) {
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `delete_${row?.newId}`,
            newLog: `service ${row?.service_code} Deleted.`,
          })
        );
      }
    }
  };

  const handleDiscDisable = (item) => {
    var itemDiscAmt = item?.max_discount === null ? 0 : parseInt(item?.max_discount);
    if (
      itemDiscAmt <= 0 ||
      parseInt(maximum_discount_percentage) <= 0 ||
      item?.quantity === '' ||
      !item?.checkbox_status ||
      !invoice_service_discount?.add ||
      !invoice_service_discount?.edit
    ) {
      return true;
    } else {
      return false;
    }
  };

  const tableColums = useMemo(
    () => [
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
        name: 'Qty',
        sortable: false,
        omit: false,
        cell: (row, index) => {
          // console.log(row);

          // disabled={
          //   item?.checkbox_status && appointmentData?.patient_type === 'Insurance' && item?.package_id
          // }
          return (
            <TableTextField
              size="small"
              disabled={
                row?.package_id || !row?.checkbox_status || !invoice_service_qty?.add || !invoice_service_qty?.edit
              }
              isdisable={
                row?.package_id || !row?.checkbox_status || !invoice_service_qty?.add || !invoice_service_qty?.edit
              }
              type="number"
              value={parseInt(row?.quantity)}
              onChange={(e) => handleQty(e, index, row)}
            />
          );
        },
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
    ],
    []
  );

  // const handleRowSelected = useCallback((state) => {
  //   dispatch(
  //     handleDirectInvTable({
  //       check: 'checkUnCheckList',
  //       selectedRows: state.selectedRows,
  //     })
  //   );
  //   dispatch(
  //     handleDirectInvTable({
  //       check: 'cashEdit',
  //     })
  //   );
  // }, []);

  // const isSelectedRows = useCallback((row) => row?.checkbox_status, []);

  return (
    <>
      <DataTable
        columns={tableColums}
        data={directInvoiceObj?.services}
        // defaultSortFieldId={1}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        // onSelectedRowsChange={handleRowSelected}
        // selectableRows
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
      />
    </>
  );
};

export default DirectInvoiceTable;
