import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fTimeString } from 'src/utils/formatTime';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
// import { PatientApptStatus } from '../appointment-daily-report/AppointmenDailyReportTable';

const PatientDemographicsTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'Salutation',
    'Email',
    'Id Type',
    'Dob',
    'Hijri Dob',
    'Patient Category',
    'Religion',
    'Profession',
    'Language',
    'New Born',
    'Address',
    'Marital Status',
    'Location',
    'Referred By',
    'Blood Group',
  ]);

  const tableColums = [
    {
      name: 'Serial No',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.id || '-',
    },

    {
      name: 'Registration Date',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.registration_date || '-',
    },

    {
      name: 'Salutation',
      sortable: true,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.salutation || '-',
    },

    {
      name: 'Patient MRN',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },

    {
      name: 'Patient Name',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = <Box>{` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}</Box>;
        return <CustomTableCell value={iValue} />;
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.iqama_id_no} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },

    {
      name: 'Phone',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Email',
      sortable: true,
      minWidth: '9rem',
      omit: false,

      cell: (row) => <CustomTableCell value={row?.email} />,
      selector: (row) => row?.email || '-',
    },
    {
      name: ' Id Type',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.id_type || '-',
    },

    {
      name: 'Iqama Id No',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Gender',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.gender || '-',
    },

    {
      name: 'Dob',
      sortable: false,
      minWidth: '9rem',
      omit: true,

      selector: (row) => (row?.dob ? moment(row?.dob).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Hijri Dob',
      sortable: false,
      minWidth: '9rem',
      omit: true,

      selector: (row) => (row?.hijri_date_of_birth ? moment(row?.hijri_date_of_birth).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Bill Type',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row.bill_type || '-',
    },
    {
      name: 'Reference MRN',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row.reference_mrn || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.country_information?.name || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.created_by_information?.name || '-',
    },
    {
      name: 'Patient Category ',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.patient_categorie || '-',
    },
    {
      name: 'Religion',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.religion || '-',
    },
    {
      name: 'Profession',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.profession || '-',
    },
    {
      name: 'Language',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.language || '-',
    },
    {
      name: 'New Born',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.new_born || '-',
    },
    {
      name: 'Address',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.address || '-',
      cell: (row) => <CustomTableCell value={row?.address} />,
    },
    {
      name: 'Marital Status ',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.marital_status || '-',
    },
    {
      name: 'Location',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.location || '-',
      cell: (row) => <CustomTableCell value={row?.location} />,
    },
    {
      name: 'Referred By',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.referred_by || '-',
      cell: (row) => <CustomTableCell value={row?.referred_by} />,
    },
    {
      name: 'Blood Group',
      sortable: false,
      minWidth: '9rem',
      omit: true,
      selector: (row) => row?.blood_group || '-',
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
      <Box>
        {filters}
        <Box sx={{ pt: 4 }}>
          <DataTable
            // title={filters}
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
        </Box>
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Patient mrn', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientDemographicsTable;
