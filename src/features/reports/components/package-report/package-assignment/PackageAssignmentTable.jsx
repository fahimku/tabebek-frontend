import { IconButton } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fNumber } from 'src/utils/formatNumber';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

export const PkgAssignmentStatus = (row) => {
  var statusString = row?.status;
  console.log(row);
  const balanceSess = Number(row?.quantity || 0) - row?.availed_sess;
  if (statusString === 'Closed') statusString = 'Closed';
  else if (
    Number(row?.receiptPlusPaidTotal) === Number(row?.pkgPriceWithoutTax) &&
    balanceSess > 0 &&
    Number(row?.availed_sess) > 0
  ) {
    statusString = 'Paid & Partial';
  } else if (Number(row?.receiptPlusPaidTotal) === Number(row?.pkgPriceWithoutTax) && balanceSess === 0) {
    statusString = 'Paid and Completed';
  } else if (Number(row?.receiptPlusPaidTotal) === 0 && balanceSess > 0 && Number(row?.availed_sess) > 0) {
    statusString = 'Unpaid and Partial';
  } else if (Number(row?.receiptPlusPaidTotal) === 0 && balanceSess === 0 && Number(row?.inv_qty) > 0) {
    statusString = 'Unpaid and Completed';
  } else if (Number(row?.receiptPlusPaidTotal) === 0 && balanceSess === 0) {
    statusString = 'Unpaid and Delivered';
  } else if (
    Number(row?.receiptPlusPaidTotal) > 0 &&
    Number(row?.receiptPlusPaidTotal) < Number(row?.pkgPriceWithoutTax) &&
    balanceSess > 0 &&
    Number(row?.availed_sess) > 0
  ) {
    statusString = 'Partially paid & Partial';
  } else if (
    Number(row?.receiptPlusPaidTotal) > 0 &&
    Number(row?.receiptPlusPaidTotal) < Number(row?.pkgPriceWithoutTax) &&
    balanceSess === 0
  ) {
    statusString = 'Partially paid & Completed';
  } else if (Number(row?.receiptPlusPaidTotal) === 0) {
    statusString = 'Unpaid';
  } else if (
    Number(row?.receiptPlusPaidTotal) > 0 &&
    Number(row?.receiptPlusPaidTotal) < Number(row?.pkgPriceWithoutTax)
  ) {
    statusString = 'Partially paid';
  } else if (Number(row?.receiptPlusPaidTotal) === Number(row?.pkgPriceWithoutTax)) {
    statusString = 'Paid';
  } else {
    statusString = row?.status;
  }
  return statusString;
};

const PackageAssignmentTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: 'From Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={moment(row?.create_date).format('DD-MM-YYYY') || '-'} />,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={`${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
    },
    {
      name: 'MRN',
      sortable: false,
      omit: false,
      minWidth: '100px',
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Reference',
      sortable: false,
      omit: false,
      minWidth: '120px',
      cell: (row) => <CustomTableCell value={row?.reference_mrn || ''} />,
      selector: (row) => row?.reference_mrn || '-',
    },
    {
      name: 'ID / Iqama',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.country_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.practitioner_name} />,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: 'Department',
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.speciality_name} />,
      selector: (row) => row?.speciality_name || '-',
    },
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.pkgCodeStr} />,
      selector: (row) => row?.pkgCodeStr || '-',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.pkgOtherCodeStr} />,
      selector: (row) => row?.pkgOtherCodeStr || '-',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.pkgDescStr,
      cell: (row) => <CustomTableCell value={row?.pkgDescStr} />,
    },
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.srvCodeStr} />,
      selector: (row) => row?.srvCodeStr,
    },
    {
      name: 'Description',
      sortable: false,
      minWidth: '180px',
      omit: false,
      selector: (row) => row?.srvDescStr,
      cell: (row) => <CustomTableCell value={row?.srvDescStr} />,
    },
    {
      name: 'Sessions',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Session Amount',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => fNumber(row?.grossAmount),
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => fNumber(row?.discountAmount),
    },
    {
      name: 'Package Price Without Tax',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.pkgPriceWithoutTax),
    },
    {
      name: 'Tax',
      sortable: false,
      omit: false,
      minWidth: '120px',
      selector: (row) => fNumber(row?.tax),
    },
    {
      name: 'Tax Exemption',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.taxE),
      minWidth: '160px',
    },
    {
      name: 'Package Price With Tax',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.grand_total) || '-',
    },
    {
      name: 'Availed Sessions',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
    },
    {
      name: 'Availed Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(row?.availed_amt) || '-',
    },
    {
      name: 'Availed Amount Without Tax',
      sortable: false,
      omit: false,
      minWidth: '220px',
      selector: (row) => fNumber(row?.availed_amt_without_tax) || '-', // do
    },
    {
      name: 'Availed Amount With Tax',
      minWidth: '220px',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.availed_amt) || '-',
    },
    {
      name: 'Balance Sessions',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => parseFloat(row?.quantity || 0) - row?.availed_sess,
    },
    {
      name: 'Balance Amount',
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(row?.balance_amt) || '-',
    },
    {
      name: 'Package Balance Amount Without Tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(row?.balance_amt_without_tax) || '-', //do
    },
    {
      name: 'Package Balance Amount With Tax',
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(row?.balance_amt) || '-',
    },
    {
      name: 'Paid Amount',
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => fNumber(row?.paid_total),
    },
    {
      name: 'Patient Receipt Amount',
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.receiptTotal) || '-',
    },
    {
      name: 'OutStanding Amount',
      sortable: false,
      omit: false,
      minWidth: '170px',
      selector: (row) => row?.pending_total,
    },
    {
      name: 'Patient Balance',
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => row?.patient_balance || '-',
    },
    {
      name: 'Mode Of Payment',
      sortable: false,
      omit: false,
      minWidth: '180px',
      cell: (row) => <CustomTableCell value={row?.methodString} />,
      selector: (row) => row?.methodString || '-',
    },
    {
      name: 'Cheque/Reference No',
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row) => <CustomTableCell value={row?.transIDString} />,
      selector: (row) => row?.transIDString || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.status} />,
      selector: (row) => row?.status || '-',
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
      cell: (row, index) => <></>,
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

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
        preDisabled={['From Date', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PackageAssignmentTable;
