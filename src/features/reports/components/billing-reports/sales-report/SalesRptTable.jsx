import { IconButton, Tooltip } from '@mui/material';
import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

export const getCompName = (row) => {
  console.log(row);
  const creditInfo = row?.invoice_information?.credit_info
    ? JSON.parse(row?.invoice_information?.credit_info || '')
    : null;
  const insuranceInfo = row?.invoice_information?.insurance_info
    ? JSON.parse(row?.invoice_information?.insurance_info || '')
    : null;
  return isInvoiceType(row?.invoice_type) === 'Cash'
    ? 'Cash'
    : isInvoiceType(row?.invoice_type) === 'Insurance'
      ? insuranceInfo?.name
      : creditInfo?.name || '-';
};

export const calcTotalVatExmpt = (row) => {
  var totalVatExmpt = 0;
  var totalNetWithVat = 0;
  var cashExmpt = row?.cash_invoice_information?.citizen_vat_exemption || 0;
  var creditExmpt = row?.credit_invoice_information?.vat_exemption_credit_receivable || 0;
  var cashNet = row?.cash_invoice_information?.net_amount || 0;
  var creditNet = row?.credit_invoice_information?.net_credit_receivable || 0;
  var insNet = row?.performa_invoice_information?.net_insurance_receivable || 0;

  totalVatExmpt = parseFloat(cashExmpt) + parseFloat(creditExmpt);
  totalNetWithVat = parseFloat(cashNet) + parseFloat(creditNet) + parseFloat(insNet);

  return { totalVatExmpt, totalNetWithVat };
};

export const getPaymentMethod = (row) => {
  var methodArr = [],
    refArr = [];
  row?.payment_information?.map((i) => {
    i?.payment_method?.map((j) => {
      methodArr.push(j?.payment_method);
      refArr.push(j?.payment_transaction_id);
    });
  });
  return {
    methodStr: methodArr?.toString(),
    refStr: refArr?.toString(),
  };
};

const SalesRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const pName = (row) =>
    `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''}  ${row?.patient_information?.family_name || ''}`;

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.create_date)) || '-',
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={pName(row)} />,
      selector: (row) => (
        <Tooltip placement="left" title={pName(row)}>
          <span>{pName(row)}</span>
        </Tooltip>
      ),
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
      selector: (row) => row?.patient_information?.country_name || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={buInfo(row)?.name} />,
      selector: (row) => (
        <Tooltip placement="left" title={buInfo(row)?.name}>
          <span>{buInfo(row)?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.staff_information?.map((i) => i?.staff_information?.name)?.toString()} />
      ),
      // selector: (row) => (
      //   <Tooltip placement="left" title={row?.invoice_information?.practitioner_info}>
      //     <span>{row?.invoice_information?.practitioner_info || '-'}</span>
      //   </Tooltip>
      // ),
    },
    {
      name: 'Invioce Type',
      sortable: false,
      omit: false,
      selector: (row) => isInvoiceType(row?.invoice_type) || '-',
    },
    {
      name: 'Cash/Insurance/Creditor',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={getCompName(row)}>
          <span>{getCompName(row) || '-'}</span>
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
      name: 'Gross Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Discount Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'Net Before VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_before_vat) || 0,
    },
    {
      name: 'VAT',
      sortable: false,
      omit: false,
      selector: (row) => (calcTotalVatExmpt(row)?.totalVatExmpt > 0 ? 0 : getFixedAmount(row?.tax) || 0),
    },
    {
      name: 'VAT Exemption',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalVatExmpt) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalNetWithVat) || 0,
    },
    {
      name: 'Credit Note Amt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        var sum = 0;
        row?.credit_note_information?.map((i) => {
          sum += i?.cash_credit_invoice_information?.net_amount || 0;
        });
        return sum;
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => handleStatus(row?.invoice_status) || '',
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => getPaymentMethod(row)?.methodStr,
    },
    {
      name: 'Payment Reference Number',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={getPaymentMethod(row)?.refStr} />,
      selector: (row) => getPaymentMethod(row)?.refStr,
    },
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
        title=""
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
        preDisabled={['Branch', 'Practitioner', 'Patient ID', 'Patient Name', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default SalesRptTable;
