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
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import { t } from 'i18next';

const PackageRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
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
      cell: (row) => (
        <CustomTableCell
          value={`${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`}
        />
      ),
    },
    {
      name: t('mrn'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
    },
    // {
    //   name: 'Reference',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.patient_information?.reference_mrn || ''} />,
    //   selector: (row) => row?.patient_information?.reference_mrn || '-',
    // },
    {
      name: t('id_iqama'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.country_information?.name || '-',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.docStr || '-'} />,
      selector: (row) => row?.docStr || '-',
    },
    {
      name: t('department'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.specialityStr || '-'} />,
      selector: (row) => row?.specialityStr || '-',
    },
    {
      name: t('so_no'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={row?.order_number ? `SO - ${row?.order_number || ''}` : `DRFT - ${row?.draft_number || ''}`}
        />
      ),
      // selector: (row) => `PKG - ${row?.code || ''}` || '-',
    },
    {
      name: t('package_code'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`PKG - ${row?.code || ''}`} />,
      selector: (row) => `PKG - ${row?.code || ''}` || '-',
    },
    {
      name: t('discription'),
      sortable: false,
      omit: false,
      selector: (row) => row?.pkgDescStr,
      cell: (row) => <CustomTableCell value={`${row?.english_description || ''}`} />,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.pkgDescStr,
      cell: (row) => <CustomTableCell value={row?.pkgQty} />,
    },
    {
      name: t('package_price'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.price} />,
      selector: (row) => row?.srvCodeStr,
    },
    {
      name: t('discount_amount'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount_amount),
    },
    {
      name: t('net_amount'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount),
    },
    {
      name: t('paid_amount'),
      sortable: false,
      omit: false,
      selector: (row) => {
        var sum = row?.receipt_amount + row?.credit_applied + row?.invoice_receipt;
        return sum > row?.net_amount ? fNumber(row?.net_amount) : fNumber(sum);
      },
    },
    // {
    //   name: 'Remaining Amount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.paid_total),
    // },
    // {
    //   name: 'Availed Sessions',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
    // },
    // {
    //   name: 'Remaining Sessions',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
    // },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      minWidth: '14rem',
      cell: (row) => <CustomTableCell value={handleStatus(row?.status)} />,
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

export default PackageRptTable;
