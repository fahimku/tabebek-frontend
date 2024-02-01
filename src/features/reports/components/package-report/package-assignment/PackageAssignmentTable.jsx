import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const PackageAssignmentTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const getText = (row) => {
    let tax = 0,
      taxE = 0,
      sessionAmount = 0,
      discountAmount = 0,
      grossAmount = 0,
      avldAmount = 0,
      blncSessions = 0;
    row?.services?.forEach((i) => {
      i?.services?.length > 0 &&
        i?.services?.forEach((j) => {
          tax += j.vat;
          taxE += j.vat_exemption;
          grossAmount += j.gross_amount;
          sessionAmount += j.gross_amount;
          discountAmount += j.discount_amount;
          avldAmount += j.price * j.consume_quantity;
          const getPaidQty = j.quantity - j.consume_quantity;
          blncSessions += j.price * getPaidQty;
        });
    });
    return { tax, taxE, grossAmount, blncSessions, avldAmount, sessionAmount, discountAmount };
  };
  const tableColums = [
    {
      name: 'From Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.create_date)) || '-',
    },
    {
      name: 'Department',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality_name || '-',
    },
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      // selector: (row) => row?.first_name + ' ' + row?.middle_name + ' ' + row?.family_name || '-',
      cell: (row) => <CustomTableCell value={`${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.country_name || '-',
    },
    {
      name: 'NID or Iqama ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Healthcare Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      selector: (row) => 'asking' || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      grow: '1',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Package price with Tax',
      sortable: false,
      omit: false,
      selector: (row) => row?.grand_total || '-',
    },
    {
      name: 'Tax',
      sortable: false,
      omit: false,

      selector: (row) => getText(row).tax || '-',
    },
    {
      name: 'Tax Exemption',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).taxE || '-',
    },
    {
      name: 'Package Price without Tax',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).grossAmount || '-',
    },
    {
      name: 'Paid Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.paid_total || '0',
    },
    {
      name: 'OutStanding Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.pending_total || '0',
    },
    {
      name: 'Availed Amount without Tax',
      sortable: false,
      omit: false,
      selector: (row) => 'Availed Amount without Tax' || '-',
    },
    {
      name: 'Availed Amount with Tax',
      sortable: false,
      omit: false,
      selector: (row) => 'Availed Amount with Tax' || '-',
    },
    {
      name: 'Package Balance Amount without tax',
      sortable: false,
      omit: false,
      selector: (row) => 'Package Balance Amount without tax' || '-',
    },
    {
      name: 'Package Balance Amount with tax',
      sortable: false,
      omit: false,
      selector: (row) => 'Package Balance Amount with tax' || '-',
    },
    {
      name: 'Patient Balance',
      sortable: false,
      omit: false,
      selector: (row) => row?.pending_total || '-',
    },
    {
      name: 'Sessions',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Session Amount',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).sessionAmount,
    },
    {
      name: 'Availed Sessions',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).discountAmount,
    },
    {
      name: 'Availed Amount',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).avldAmount,
    },
    {
      name: 'Balance Sessions',
      sortable: false,
      omit: false,
      selector: (row) => getText(row).blncSessions,
    },
    {
      name: 'Healthcare Package Assignment: Balance Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.pending_total || '0',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.services.map((v) => v.english_description).join(', ') || '-',
      grow: '3',
    },
    {
      name: 'Item Code',
      sortable: false,
      omit: false,
      selector: (row) => 'Service Code' || '-',
      selector: (row) => {
        const serviceCodes = row?.services?.map((val) => val?.services?.map((v) => v.code).join(', ')).join(', ');
        return serviceCodes || '-';
      },
    },
    {
      name: 'Item Name',
      sortable: false,
      omit: false,
      selector: (row) => {
        const serviceCodes = row?.services
          ?.map((val) => val?.services?.map((v) => v.english_description).join(', '))
          .join(', ');
        return serviceCodes || '-';
      },
    },
    {
      name: 'Healthcare Package Assignment: Paid Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.paid_total || '0',
    },
    {
      name: 'Mode Of Payment',
      sortable: false,
      omit: false,
      selector: (row) => 'Payment mode' || '-',
    },
    {
      name: 'Cheque/Reference No',
      sortable: false,
      omit: false,
      selector: (row) => 'referecnce' || '-',
    },
    // ==========
    // {
    //   name: 'Branch',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Tooltip placement="left" title={row?.business_unit_information?.name}>
    //       <span>{row?.business_unit_information?.name || '-'}</span>
    //     </Tooltip>
    //   ),
    // },
    // {
    //   name: 'Invoice Number',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) =>
    //     row?.branch_invoice_information?.invoice_number
    //       ? row?.branch_invoice_information?.invoice_number
    //       : row?.branch_invoice_information?.performa_number || '-',
    // },
    // {
    //   name: 'Service/Package Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.service_code || '-',
    // },
    // {
    //   name: 'Service/Package Desc.(english)',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Tooltip placement="left" title={row?.service_description_english}>
    //       <span>{row?.service_description_english || '-'}</span>
    //     </Tooltip>
    //   ),
    // },
    // {
    //   name: 'Service/Package Desc.(arabic)',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Tooltip placement="left" title={row?.service_description_arabic}>
    //       <span>{row?.service_description_arabic || '-'}</span>
    //     </Tooltip>
    //   ),
    // },
    // {
    //   name: 'Qty',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.quantity || 0,
    // },
    // {
    //   name: 'Number Of Session',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.no_of_session || 0,
    // },
    // {
    //   name: 'Consumed Qty',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.consumed_qty || 0,
    // },
    // // {
    // //   name: 'Net Qty',
    // //   sortable: false,
    // //   omit: false,
    // //   selector: (row) => row?.payment_transaction_id || '-',
    // // },
    // {
    //   name: 'Next Appt. Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.next_appointment_date || '-',
    // },
    // {
    //   name: 'Last Appt. Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.last_appointment_date || '-',
    // },
    // {
    //   name: 'Created By',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.invoice_information?.created_by || '-',
    // },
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

export default PackageAssignmentTable;
