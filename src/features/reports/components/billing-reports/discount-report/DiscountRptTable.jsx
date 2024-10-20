import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const DiscountRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) =>
        (
          <CustomTableCell
            value={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            }`}
          />
        ) || '',
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.family_name || ''
        }`,
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.patient_information?.country_name} /> || '',
      selector: (row) => row?.patient_information?.country_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.invoice_information?.practitioner_info} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={row?.invoice_information?.practitioner_info}>
          <span>{row?.invoice_information?.practitioner_info || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={buInfo(row)?.name} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={buInfo(row)?.name}>
          <span>{buInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => (row?.invoice_number ? row?.invoice_number : row?.performa_number || '-'),
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Service Desc.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.service_description_english} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Unit Price',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.unit_price) || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount) || 0,
    },
    {
      name: 'Disc.(amt)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat) || 0,
    },
    {
      name: 'VAT amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_amount) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.invoice_information?.created_by} /> || '',
      selector: (row) => row?.invoice_information?.created_by || '-',
    },
  ];

  return (
    <>
      <DataTable
        title=""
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

export default DiscountRptTable;
