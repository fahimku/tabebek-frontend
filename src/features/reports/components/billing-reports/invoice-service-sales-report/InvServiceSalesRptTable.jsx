import { Tooltip } from '@mui/material';
import React from 'react';
import { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const InvServiceSalesRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);

  const calcTotalVatExmpt = useCallback((row) => {
    var totalVatExmpt = 0;
    var totalNetWithVat = 0;
    var cashExmpt = row?.cash_invoice_information?.citizen_vat_exemption || 0;
    var creditExmpt = row?.credit_invoice_information?.vat_exemption_credit_receivable || 0;
    totalVatExmpt = cashExmpt + creditExmpt;
    totalNetWithVat = row?.net_amount - totalVatExmpt;
    return { totalVatExmpt, totalNetWithVat };
  }, []);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={buInfo(row)?.name} /> || '',
      selector: (row) => (
        <Tooltip placement="left" title={buInfo(row)?.name || '-'}>
          <span>{buInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.branch_invoice_information?.invoice_number
          ? row?.branch_invoice_information?.invoice_number
          : row?.branch_invoice_information?.performa_number || '-',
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
        <Tooltip placement="left" title={row?.service_description_english || ''}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.quantity) || 0,
    },
    {
      name: 'Unit Price',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.unit_price) || 0,
    },
    {
      name: 'Gross Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amt) || 0,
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
      name: 'VAT Exemption',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalVatExmpt),
    },
    {
      name: 'Net With VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalNetWithVat),
    },
    {
      name: 'Prepared By',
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

export default InvServiceSalesRptTable;
