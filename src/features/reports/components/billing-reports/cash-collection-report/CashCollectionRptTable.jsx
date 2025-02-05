import { Box, Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate } from 'src/constants/helper';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { t } from 'i18next';

export const formatInvoiceOrServiceOrder = (items, prefix) => {
  return items
    .map((v, i, arr) => {
      const separator = i === 1 || i === arr.length - 1 ? '' : ', ';
      return `${prefix} - ${v?.invoice_number || v?.order_number || '-'}${separator}`;
    })
    .join('');
};

const CashCollectionRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const navigate = useNavigate();

  const tableColumns = [
    {
      name: t('patient'),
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
      name: t('patient_id'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.patient_information?.country_information?.name} /> || '',
      selector: (row) => row?.patient_information?.country_information?.name || '',
    },
    {
      name: t('section'),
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
      name: t('receipt_no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: t('Branch'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.business_unit_name} />,
      selector: (row) => row?.business_unit_name || '-',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name)?.toString()} />,
      selector: (row) => row?.doctor || '-',
    },
    {
      name: 'Service Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_type || '-',
    },
    // {
    //   name: 'Receipt Type',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.receipt_type || '-',
    // },
    {
      name: t('before_vat_amt'),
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
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => {
        return row?.patient_information?.country_id !== 191 ? ((row?.amount / 100) * 15).toFixed(2) || '-' : 0;
      },
    },
    {
      name: t('receipt_amount'),
      sortable: false,
      omit: false,
      selector: (row) => row?.amount,
    },
    {
      name: t('payment_method'),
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
      name: t('payment_ref_no'),
      sortable: false,
      omit: false,
      cell: (row) => row?.payment_transaction_id || '',
      selector: (row) => row?.payment_transaction_id || '-',
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => handlePaymentStatus(row?.receipt_status) || '',
      selector: (row) => row?.receipt_status || '-',
    },
    {
      name: t('create_by'),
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
        paginationComponent={DataTablePagination}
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
