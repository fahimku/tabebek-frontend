import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { handleInvoiceStatus, handleInvoiceTable } from 'src/features/billing/config/BillingSlice';
import { customStyles } from '../invoice-table/InvoiceTable';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import CustomTablePagination from '../invoice-table/CustomTablePagination';

const AddCashInvoiceService = ({
  data,
  filters,
  handlePerRowsChange,
  handlePageChange,
  totalRows,
  loading,
  invType,
}) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_service } = roleHasPermissionList;

  const handleAdd = (item) => {
    if (invoice_add_service?.add) {
      dispatch(
        handleInvoiceTable({
          check: 'add',
          item,
          listType: 'Service',
        })
      );

      dispatch(
        handleInvoiceTable({
          check: invType,
        })
      );
      dispatch(handleInvoiceStatus(true));
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      selector: (row) => row?.service_code,
    },
    {
      name: 'Desc.',
      sortable: false,
      fixed: true,
      selector: (row) => row?.service_description_english,
    },
    {
      name: 'price',
      sortable: false,
      fixed: true,
      selector: (row) => row?.price,
    },
    {
      name: 'Net Amount',
      sortable: false,
      fixed: true,
      selector: (row) => row?.net_amount || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <Tooltip placement="left" title={invoice_add_service?.add ? 'add' : "you don't have permission"}>
          <IconButton
            onClick={() => handleAdd(row)}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <AddBoxIcon size="small" row={row} />
          </IconButton>
        </Tooltip>
      ),
      allowOverflow: true,
      button: true,
      fixed: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={data}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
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

export default AddCashInvoiceService;

// const index = invoiceViewObj?.services?.findIndex((o) => o?.service_code === item?.service_code);
// if (index === -1) {
//   dispatch(
//     handleInvoiceTable({
//       check: 'add',
//       newItem: objFormat,
//       listType: 'Service',
//     })
//   );
//   dispatch(
//     handleInvActivityLogs({
//       id: `add_item_${item?.service_code}`,
//       newLog: `New service ${item?.service_code} added.`,
//     })
//   );
// } else {
//   dispatch(
//     handleInvoiceTable({
//       check: 'qty',
//       index,
//       newValue: invoiceViewObj?.services[index]?.quantity + 1,
//     })
//   );
//   dispatch(
//     handleInvActivityLogs({
//       id: `update_item_${item?.service_code}`,
//       newLog: `service ${item?.service_code} Updated. qty changed from ${
//         logPurposeObj?.services[index]?.quantity
//       } to ${invoiceViewObj?.services[index]?.quantity + 1}`,
//     })
//   );
// }
