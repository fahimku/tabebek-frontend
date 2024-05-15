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

export const getCompName = (row) => {
  return isInvoiceType(row?.invoice_type) === 'Cash'
    ? 'Cash'
    : isInvoiceType(row?.invoice_type) === 'Insurance'
      ? insuranceInfo(row)?.name
      : creditInfo(row)?.name || '-';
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

const SalesRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const creditInfo = (row) => JSON.parse(row?.invoice_information?.credit_info);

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
      cell: (row) => <CustomTableCell value={row?.invoice_information?.practitioner_info} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.invoice_information?.practitioner_info}>
          <span>{row?.invoice_information?.practitioner_info || '-'}</span>
        </Tooltip>
      ),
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
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_status || 0,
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
        preDisabled={['Branch', 'Practitioner', 'Patient ID', 'Patient Name', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default SalesRptTable;

// const tableCalc = (row) => {
//   var amount = 0;
//   var vatExemption = 0;
//   var netAmount = 0;
//   var insuranceInfo = row?.invoice_information ? JSON.parse(row?.invoice_information?.insurance_info) : '';
//   var creditInfo = row?.invoice_information ? JSON.parse(row?.invoice_information?.credit_info) : '';
//   vatExemption += row?.cash_invoice_information ? row?.cash_invoice_information?.citizen_vat_exemption : 0;
//   var netAmount = row?.cash_invoice_information ? row?.cash_invoice_information?.net_amount : 0;
//   var pendingAmount = row?.cash_invoice_information ? row?.cash_invoice_information?.pending_amount : 0;
//   amount += row?.cash_invoice_information ? row?.cash_invoice_information?.co_insurance : 0;
//   if (row?.performa_invoice_information) {
//     customer = insuranceInfo ? insuranceInfo?.name : '-';
//     var insAmount = row?.performa_invoice_information
//       ? row?.performa_invoice_information?.net_insurance_receivable
//       : 0;
//     netAmount += insAmount;
//     pendingAmount = pendingAmount + insAmount;
//     var insWithoutVatAmount = row?.performa_invoice_information
//       ? row?.performa_invoice_information?.insurance_receivable
//       : 0;
//     amount += insWithoutVatAmount;
//   } else if (row?.credit_invoice_information) {
//     customer = creditInfo ? creditInfo?.name : '-';
//     var creditVatExemption = row?.credit_invoice_information
//       ? row?.credit_invoice_information?.vat_exemption_credit_receivable
//       : 0;
//     vatExemption += creditVatExemption;
//     creditAmount = row?.credit_invoice_information ? row?.credit_invoice_information?.net_credit_receivable : 0;
//     netAmount += creditAmount;
//     pendingAmount = pendingAmount + creditAmount;
//     credotWithoutVatAmount = row?.credit_invoice_information ? row?.credit_invoice_information?.credit_receivable : 0;
//     amount += credotWithoutVatAmount;
//   } else {
//     customer = '';
//   }
// };

// const handleTableAmt = (item) => {
//   const {
//     invoice_type,
//     actual_invoice_type,
//     net_before_vat,
//     tax,
//     citizen_vat_exemption,
//     co_insurance,
//     vat_on_co_insurance,
//     insurance_credit_receivable,
//     vat_on_insurance_credit_receivable,
//     citizen_vat_exemption_insurance_credit_receivable,
//     net_insurance_credit_receivable,
//     net_amount,
//   } = item;

//   var amount = 0;
//   var vat = 0;
//   var exception = 0;
//   var netAmt = net_amount;

//   if (isInvoiceType(invoice_type) === 'Cash') {
//     if (actual_invoice_type == 'Cash') {
//       amount = net_before_vat;
//       vat = tax;
//       exception = citizen_vat_exemption;
//     } else {
//       amount = co_insurance;
//       vat = vat_on_co_insurance;
//       exception = citizen_vat_exemption;
//     }
//   } else {
//     amount = insurance_credit_receivable;
//     vat = vat_on_insurance_credit_receivable;
//     exception = citizen_vat_exemption_insurance_credit_receivable;
//     netAmt = net_insurance_credit_receivable;
//   }
//   return {
//     amount,
//     vat,
//     exception,
//     netAmt,
//   };
// };
