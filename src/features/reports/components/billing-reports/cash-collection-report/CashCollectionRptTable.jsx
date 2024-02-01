import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const CashCollectionRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Receipt Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_name || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.first_name || '' + row?.middle_name || '' + row?.family_name || '',
    },
    {
      name: 'Paitnet Iqama',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.doctor || '-',
    },
    {
      name: 'Receipt Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_type || '-',
    },
    {
      name: 'Section',
      sortable: false,
      omit: false,
      // selector: (row) => row?.receipt_type || '-',
      selector: (row) => {
        let section = '';
        if (row.section === 'Invoice') {
          row?.receipt_invoice.length > 0 &&
            row?.receipt_invoice.map((v, i, Arr) => {
              if (i === 1 || i === Arr[Arr.length - 1]) {
                section += `INV-${v?.invoice_number || '-'} `;
              } else {
                section += `INV-${v?.invoice_number || '-'}, `;
              }
            });
        } else {
          row?.service_order.length > 0 &&
            row?.service_order.map((v, i, Arr) => {
              if (i === 1 || i === Arr[Arr.length - 1]) {
                section += `SO-${v?.order_number || '-'} `;
              } else {
                section += `SO-${v?.order_number || '-'}, `;
              }
            });
        }
        return section;
      },
    },
    {
      name: 'Receipt Amount',
      sortable: false,
      omit: false,
      selector: (row) => {
        let amount = 0;
        row?.payment_method.map((v) => {
          amount += v.amount;
        });
        return amount || '-';
      },
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => {
        let method = '';
        row?.payment_method.map((v, i, Arr) => {
          if (i === 1 || i === Arr[Arr.length - 1]) {
            method += v.payment_method + ' ';
          } else {
            method += `${v.payment_method || '-'}, `;
          }
        });
        return method || '-';
      },
    },
    {
      name: 'Payment Reference Number',
      sortable: false,
      omit: false,
      selector: (row) => {
        let tId = '';
        row?.payment_method.map((v, i, Arr) => {
          if (i === 1 || i === Arr[Arr.length - 1]) {
            tId += `${v.payment_transaction_id} ` || '-';
          } else {
            tId += `${v.payment_transaction_id || '-'}, `;
          }
        });
        return tId;
      },
    },
    {
      name: 'Create By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_by || '-',
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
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
