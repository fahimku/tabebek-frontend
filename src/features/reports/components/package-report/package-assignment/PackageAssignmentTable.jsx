import { IconButton } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fNumber } from 'src/utils/formatNumber';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { t } from 'i18next';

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

const PackageAssignmentTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('from_date'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={moment(row?.create_date).format('DD-MM-YYYY') || '-'} />,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={`${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
    },
    {
      name: t('mrn'),
      sortable: false,
      omit: false,
      minWidth: '100px',
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: t('reference'),
      sortable: false,
      omit: false,
      minWidth: '120px',
      cell: (row) => <CustomTableCell value={row?.reference_mrn || ''} />,
      selector: (row) => row?.reference_mrn || '-',
    },
    {
      name: t('id_iqama'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.country_name || '-',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.practitioner_name} />,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: t('department'),
      sortable: false,
      omit: false,
      minWidth: '170px',
      cell: (row) => <CustomTableCell value={row?.speciality_name} />,
      selector: (row) => row?.speciality_name || '-',
    },
    {
      name: t('package_code'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.pkgCodeStr} />,
      selector: (row) => row?.pkgCodeStr || '-',
    },
    {
      name: t('other_code'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.pkgOtherCodeStr} />,
      selector: (row) => row?.pkgOtherCodeStr || '-',
    },
    {
      name: t('discription'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.pkgDescStr,
      cell: (row) => <CustomTableCell value={row?.pkgDescStr} />,
    },
    {
      name: t('service_code'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      cell: (row) => <CustomTableCell value={row?.srvCodeStr} />,
      selector: (row) => row?.srvCodeStr,
    },
    {
      name: t('discription'),
      sortable: false,
      minWidth: '180px',
      omit: false,
      selector: (row) => row?.srvDescStr,
      cell: (row) => <CustomTableCell value={row?.srvDescStr} />,
    },
    {
      name: t('sessions'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row?.quantity || '-',
    },
    {
      name: t('session_amount'),
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => fNumber(row?.grossAmount),
    },
    {
      name: t('discount_amount'),
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => fNumber(row?.discountAmount),
    },
    {
      name: t('package_price_without_tax'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.pkgPriceWithoutTax),
    },
    {
      name: t('tax'),
      sortable: false,
      omit: false,
      minWidth: '120px',
      selector: (row) => fNumber(row?.tax),
    },
    {
      name: t('tax_exemption'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.taxE),
      minWidth: '160px',
    },
    {
      name: t('package_price_with_tax'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.grand_total) || '-',
    },
    {
      name: t('availed_sessions'),
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
    },
    {
      name: t('availed_amount'),
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(row?.availed_amt) || '-',
    },
    {
      name: t('availed_amount_without_tax'),
      sortable: false,
      omit: false,
      minWidth: '220px',
      selector: (row) => fNumber(row?.availed_amt_without_tax) || '-', // do
    },
    {
      name: t('availed_amount_with_tax'),
      minWidth: '220px',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.availed_amt) || '-',
    },
    {
      name: t('balance_sessions'),
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => parseFloat(row?.quantity || 0) - row?.availed_sess,
    },
    {
      name: t('balance_amount'),
      sortable: false,
      omit: false,
      minWidth: '180px',
      selector: (row) => fNumber(row?.balance_amt) || '-',
    },
    {
      name: t('package_balance_amount_without_tax'),
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(row?.balance_amt_without_tax) || '-', //do
    },
    {
      name: t('package_balance_amount_with_tax'),
      sortable: false,
      omit: false,
      minWidth: '280px',
      selector: (row) => fNumber(row?.balance_amt) || '-',
    },
    {
      name: t('paid_amount'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => fNumber(row?.paid_total),
    },
    {
      name: t('patient_receipt_amount'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      selector: (row) => fNumber(row?.receiptTotal) || '-',
    },
    {
      name: t('outStanding_amount'),
      sortable: false,
      omit: false,
      minWidth: '170px',
      selector: (row) => row?.pending_total,
    },
    {
      name: t('patientbalance'),
      sortable: false,
      omit: false,
      minWidth: '160px',
      selector: (row) => row?.patient_balance || '-',
    },
    {
      name: t('mode_of_payment'),
      sortable: false,
      omit: false,
      minWidth: '180px',
      cell: (row) => <CustomTableCell value={row?.methodString} />,
      selector: (row) => row?.methodString || '-',
    },
    {
      name: t('cheque_reference_no'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row) => <CustomTableCell value={row?.transIDString} />,
      selector: (row) => row?.transIDString || '-',
    },
    {
      name: t('status'),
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
        preDisabled={['From Date', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PackageAssignmentTable;
