import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton, Tooltip } from '@mui/material';

import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
// import ReceiptTableAction from './ReceiptTableAction';
import SalesReturnsTableAccordion from './SalesReturnsTableAccordion';
import { fNumber } from 'src/utils/formatNumber';

import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const ReceiptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        var title = '';
        if (row?.type === 'Pay') {
          title = `Pay - ${row?.receipt_number || ''}`;
        } else if (row?.receipt_status === 'Approved' || row?.receipt_status === 'Cancelled') {
          title = `REC - ${row?.receipt_number || ''}`;
        } else {
          title = `DRFT - ${row?.draft_number || ''}`;
        }
        return (
          <Tooltip
            placement="left"
            enterDelay={500}
            leaveDelay={200}
            title={title}
            //You don't have permission
          >
            <Box className="styledLink">{title}</Box>
          </Tooltip>
        );
      },
      // selector: (row) =>
      //   row?.receipt_status === 'Approved'
      //     ? `REC - ${row?.receipt_number || ''}`
      //     : `REC - ${row?.draft_number || ''}` || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>
            {`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''}  ${
              row?.patient_information?.family_name || ''
            } `}
          </span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.customer_information?.name || ''}>
          <span>{row?.customer_information?.name}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Advance Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.advance_amount),
      fixed: true,
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.receipt_amount),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_method_information?.map((i) => i?.mode)?.toString() || '-',
      cell: (row) => {
        const str = row?.payment_method_information?.map((i) => i?.mode)?.toString() || '-';
        return <CustomTableCell value={str} />;
      },
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Reference No.',
      sortable: false,
      omit: false,
      selector: (row) => {
        var str = row?.payment_method_information
          ?.map((i) => i?.payment_transaction_id)
          ?.filter((id) => !!id) // remove undefined, null, 0, empty strings
          ?.toString();
        return str || '-';
      },
      cell: (row) => {
        var str = row?.payment_method_information
          ?.map((i) => i?.payment_transaction_id)
          ?.filter((id) => !!id) // remove undefined, null, 0, empty strings
          ?.toString();
        return <CustomTableCell value={str} />;
      },
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Payment Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handlePaymentStatus(row?.receipt_status) || '',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      sortable: false,
      omit: false,
      //   cell: (row) => <ReceiptTableAction row={row} fetchList={fetchList} />,
      style: {
        minWidth: '0 !important',
      },
    },
  ];

  const ExpandedComponent = ({ data }) => <SalesReturnsTableAccordion selectedItem={data} />;

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title=""
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Date', 'Patient', 'Bill Type', 'Due Amount']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ReceiptTable;
