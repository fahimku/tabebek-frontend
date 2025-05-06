import { IconButton, Tooltip } from '@mui/material';
import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import { t } from 'i18next';
import moment from 'moment';

export const getCompName = (row) => {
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

export const calcTotalTax = (row) => {
  var totalVat = 0;
  var cashVat = row?.cash_invoice_information?.vat_on_co_insurance || 0;
  var creditVat = row?.credit_invoice_information?.vat_on_credit_receivable || 0;
  var insVat = row?.performa_invoice_information?.vat_on_insurance_receivable || 0;

  totalVat = parseFloat(cashVat) + parseFloat(creditVat) + parseFloat(insVat);

  return totalVat;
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
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_information?.map((i) => i?.appointment_id)?.toString() || '-',
    },
    {
      name: t('patient_mrn'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
    },
    {
      name: t('patient_name'),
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
      name: t('patient_id'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.country_name || '-',
    },
    {
      name: t('Branch'),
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
      name: t('practitioner'),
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
      name: t('Service Type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_information?.map((i) => i?.service_type_information?.name)?.toString() || '-',
    },
    {
      name: t('Section'),
      sortable: false,
      omit: false,
      selector: (row) => row?.section || '-',
    },
    {
      name: t('invoice_type'),
      sortable: false,
      omit: false,
      selector: (row) => isInvoiceType(row?.invoice_type) || '-',
    },
    {
      name: t('cash_insurance_creditor'),
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={getCompName(row)}>
          <span>{getCompName(row) || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: t('invoice_no'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.invoice_number ? row?.invoice_number : row?.performa_number || '-'),
    },
    {
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: t('discount_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: t('net_before_vat'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_before_vat) || 0,
    },
    {
      name: t('vat'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalTax(row)) || 0,
      // selector: (row) => (calcTotalVatExmpt(row)?.totalVatExmpt > 0 ? 0 : getFixedAmount(row?.tax) || 0),
    },
    {
      name: t('vat_exemption'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalVatExmpt) || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(calcTotalVatExmpt(row)?.totalNetWithVat) || 0,
    },
    {
      name: t('credit_note_amt'),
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
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => handleStatus(row?.invoice_status) || '',
    },
    {
      name: t('payment_method'),
      sortable: false,
      omit: false,
      selector: (row) => getPaymentMethod(row)?.methodStr,
    },
    {
      name: t('payment_reference_number'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={getPaymentMethod(row)?.refStr} />,
      selector: (row) => getPaymentMethod(row)?.refStr,
    },
    {
      name: t('invoice_created_by'),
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
