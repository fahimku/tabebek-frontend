import { Box, Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate } from 'src/constants/helper';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const formatInvoiceOrServiceOrder = (items, prefix) => {
  return items
    .map((v, i, arr) => {
      const separator = i === 1 || i === arr.length - 1 ? '' : ', ';
      return `${prefix}-${v?.invoice_number || v?.order_number || '-'}${separator}`;
    })
    .join('');
};

const CashCollectionRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const navigate = useNavigate();

  const tableColumns = [
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `,
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.patient_information?.country_information?.name} /> || '',
      selector: (row) => row?.patient_information?.country_information?.name || '',
    },
    {
      name: 'Section',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.section === 'Invoice') {
          return formatInvoiceOrServiceOrder(row?.receipt_invoice, 'INV');
        } else {
          return formatInvoiceOrServiceOrder(row?.service_order, 'SO');
        }
      },
    },
    {
      name: 'Receipt No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.business_unit_name} />,
      selector: (row) => row?.business_unit_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name)?.toString()} />,
      selector: (row) => row?.doctor || '-',
    },
    // {
    //   name: 'Receipt Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.receipt_type || '-',
    // },
    {
      name: 'Before Vat Amt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        var vatAmt = 0;
        if (row?.patient_information?.country_id !== 191) {
          vatAmt = (row?.amount / 100) * 15;
        }
        return (row?.amount - vatAmt).toFixed(2) || '-';
      },
    },
    {
      name: 'Vat Amt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        return row?.patient_information?.country_id !== 191 ? ((row?.amount / 100) * 15).toFixed(2) || '-' : 0;
      },
    },
    {
      name: 'Receipt Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.amount,
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      cell: (row) => (row?.mode ? row?.mode : row?.payment_method || ''),
      selector: (row) => (row?.mode ? row?.mode : row?.payment_method || '-'),
    },
    // {
    //   name: 'Amount',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => row?.amount || '',
    //   selector: (row) => row?.amount || '-',
    // },
    {
      name: 'Payment Ref. No.',
      sortable: false,
      omit: false,
      cell: (row) => row?.payment_transaction_id || '',
      selector: (row) => row?.payment_transaction_id || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handlePaymentStatus(row?.receipt_status) || '',
      selector: (row) => row?.receipt_status || '-',
    },
    {
      name: 'Create By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by} />,
      selector: (row) => row?.created_by || '-',
    },
  ];

  return (
    <>
      <DataTable
        title=""
        columns={tableColumns}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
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

export default CashCollectionRptTable;
