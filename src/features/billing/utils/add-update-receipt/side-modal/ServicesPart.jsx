import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { LinearIndeterminate, customStyles } from '../../../blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from '../../../blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { handleAdvanceReceiptList, handleInvActivityLogs } from 'src/features/billing/config/BillingSlice';

const ServicesPart = ({ data, filters, handlePerRowsChange, handlePageChange, totalRows, loading }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_service } = roleHasPermissionList;

  const handleAdd = (item) => {
    if (invoice_add_service?.add) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `added_service_id`,
          newLog: `New Service ${item?.service_description_english} Added`,
        })
      );
      dispatch(
        handleAdvanceReceiptList({
          check: 'add_receipt_list',
          item,
          listType: 'Service',
        })
      );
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

export default ServicesPart;
