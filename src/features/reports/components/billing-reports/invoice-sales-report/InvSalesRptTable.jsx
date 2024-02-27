import { IconButton, Tooltip } from '@mui/material';
import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import SettingsIcon from '@mui/icons-material/Settings';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const InvSalesRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const tableCalc = (row) => {
    var vatExemption = 0;
    var netAmount = 0;
    var pendingAmount = 0;
    var customer = '';
    var invInfo = row?.invoice_information;
    var insuranceInfo = invInfo?.insurance_info ? JSON.parse(invInfo?.insurance_info) : '';
    var creditInfo = invInfo?.credit_info ? JSON.parse(invInfo?.credit_info) : '';

    vatExemption += row?.cash_invoice_information ? row?.cash_invoice_information?.citizen_vat_exemption : 0;
    netAmount += row?.cash_invoice_information ? row?.cash_invoice_information?.net_amount : 0;
    pendingAmount += row?.cash_invoice_information ? row?.cash_invoice_information?.pending_amount : 0;

    if (row?.performa_invoice_information) {
      customer = insuranceInfo ? insuranceInfo?.name : '-';
      var insAmount = row?.performa_invoice_information
        ? row?.performa_invoice_information?.net_insurance_receivable
        : 0;
      netAmount += insAmount;
      pendingAmount += insAmount;
    } else if (row?.credit_invoice_information) {
      customer = creditInfo ? creditInfo?.name : '-';
      var creditVatExemption = row?.credit_invoice_information
        ? row?.credit_invoice_information?.vat_exemption_credit_receivable
        : 0;
      vatExemption += creditVatExemption;
      var creditAmount = row?.credit_invoice_information ? row?.credit_invoice_information?.net_credit_receivable : 0;
      netAmount += creditAmount;
      pendingAmount += creditAmount;
    } else {
      customer = `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''}  ${
        row?.patient_information?.family_name || ''
      }`;
    }
    return { customer, vatExemption, netAmount, pendingAmount };
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.create_date)) || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            <Tooltip placement="left" title={buInfo(row)?.name || '-'}>
              <span>{buInfo(row)?.name || '-'}</span>
            </Tooltip>
          }
        />
      ),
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
      selector: (row) => (row?.invoice_number ? row?.invoice_number : row?.performa_number || '-'),
    },
    {
      name: 'Appointment No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      selector: (row) => isInvoiceType(row?.invoice_type) || '-',
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            <Tooltip placement="left" title={tableCalc(row)?.customer || ''}>
              <span>{tableCalc(row)?.customer || '-'}</span>
            </Tooltip>
          }
        />
      ),
      selector: (row) => (
        <Tooltip placement="left" title={tableCalc(row)?.customer || ''}>
          <span>{tableCalc(row)?.customer || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Gross amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.gross_amount) || 0,
    },
    {
      name: 'Disc.(amt)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.discount_amount) || 0,
    },
    {
      name: 'Total before vat',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_before_vat) || 0,
    },
    {
      name: 'VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.tax) || 0,
    },
    {
      name: 'VAT Exemption',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(tableCalc(row)?.vatExemption),
    },
    {
      name: 'Net With VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(tableCalc(row)?.netAmount),
    },
    {
      name: 'Credit Applied',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.cash_invoice_information?.credit_applied) || 0,
    },
    {
      name: 'Receipt',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.cash_invoice_information?.receipt_amount) || 0,
    },
    {
      name: 'Balance',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(tableCalc(row)?.pendingAmount),
    },
    // {
    //   name: 'Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.invoice_information?.created_by || '-',
    // },
    {
      name: 'Invoice Created By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.invoice_information?.created_by} />,
      selector: (row) => row?.invoice_information?.created_by || '-',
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
      //   cell: (row) => <ServiceOrderTableAction size="small" row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
  ];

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
        title={filters}
        columns={visibleColumns}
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
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Date', 'Branch', 'Practitioner', 'Patient ID', 'Patient Name', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default InvSalesRptTable;
