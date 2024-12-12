import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fTimeString } from 'src/utils/formatTime';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';
import { fNumber } from 'src/utils/formatNumber';
import { t } from 'i18next';

const patientAptClr = (status) => {
  switch (status) {
    case 'Scheduled':
      return {
        color: '#17a2b8',
        bgColor: '#b3f5ff57',
      };
    case 'Visited':
      return {
        color: '#BC8F8F',
        bgColor: '#b3f5ff57',
      };
    case 'Cancelled':
      return {
        color: '#CD0202',
        bgColor: '#f1b3b36b',
      };
    case 'Completed':
      return {
        color: '#12ac3e',
        bgColor: '#c6ffd659',
      };
    case 'In Progress':
      return {
        color: '#008080',
        bgColor: '#afe9e95e',
      };
    case 'No Show':
      return {
        color: '#b592ff',
        bgColor: '#ccc3ff42',
      };
    case 'Confirmed':
      return {
        color: '#b592ff',
        bgColor: '#b8adfb52',
      };
    case 'Arrived':
      return {
        color: '#FFC0CB',
        bgColor: '#ffe0e570',
      };
    default:
      return {
        color: '#FFC0CB',
        bgColor: '#8888881f',
      };
  }
};
export const PatientApptStatus = ({ row }) => {
  return (
    <>
      {row?.appt_status_information?.id ? (
        <MuiChip
          color={row?.appt_status_information?.font_colour}
          bgColor={row?.appt_status_information?.colour}
          label={row?.appt_status_information?.name}
        />
      ) : (
        ''
      )}
    </>
  );
};
const AppointmenDailyReportTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('appointment_id'),
      sortable: false,
      omit: false,
      selector: (row) => `APPT - ${row?.appointment_id}` || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {` ${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.doctor_name}>
          <span>{row?.doctor_name}</span>
        </Tooltip>
      ),
    },
    {
      name: t('department'),
      sortable: false,
      omit: false,
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality_name} />,
      selector: (row) => row?.speciality_information?.speciality_name || '-',
    },
    {
      name: t('type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_type_information?.name || '-',
    },
    {
      name: t('service_type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.service_type_information?.name || '-',
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('time'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => fTimeString(row?.start_time) || '-',
    },
    {
      name: t('services'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => <CustomTableCell value={row?.services?.map((i) => i?.english_description).toString() || '-'} />,
      selector: (row) => row?.services?.map((i) => i?.english_description).toString() || '-',
    },
    {
      name: t('delivery_number'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => row?.delivery_information?.delivery_number || '-',
    },
    {
      name: t('delivery_date'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) =>
        row?.delivery_information?.create_date
          ? moment(row?.delivery_information?.create_date).format('DD-MM-YYYY')
          : '-',
    },
    {
      name: t('invoice_number'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => row?.invoice_information?.invoice_number || '-',
    },
    {
      name: t('invoice_amount'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) =>
        fNumber((row?.invoice_information?.receipt_amount || 0) + (row?.invoice_information?.credit_applied || 0)) ||
        '-',
    },
    {
      name: t('invoice_date'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) =>
        row?.invoice_information?.create_date
          ? moment(row?.invoice_information?.create_date).format('DD-MM-YYYY')
          : '-',
    },
    {
      name: t('invoice_created_by'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => <CustomTableCell value={row?.invoice_information?.name} />,
      selector: (row) => row?.invoice_information?.name || '-',
    },

    {
      name: t('payment_number'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => row?.receipt_information?.receipt_number || '-',
    },
    {
      name: t('payment_amount'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) =>
        fNumber((row?.receipt_information?.paid_amount || 0) + (row?.receipt_information?.advance_amount || 0)) || '-',
    },
    {
      name: t('payment_date'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) =>
        row?.receipt_information?.create_date
          ? moment(row?.receipt_information?.create_date).format('DD-MM-YYYY')
          : '-',
    },
    {
      name: t('created_by'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by || ''} />,
      selector: (row) => <CustomTableCell value={row?.created_by || ''} />,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
      cell: (row) => <PatientApptStatus row={row} />,
    },

    // {
    //   name: 'Invoiced',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.appointment_status || '-',
    // },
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
      maxWidth: '0',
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
      <Box pb={3}>{filters}</Box>

      <DataTable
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
        preDisabled={['Date', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AppointmenDailyReportTable;
