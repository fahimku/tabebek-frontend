import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { t } from 'i18next';

const PatientDemographicsTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'Salutation',
    'Email',
    'Id Type',
    'Date Of Birth',
    'Hijri Date Of Birth',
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
      name: t('serial_no'),
      sortable: false,
      minWidth: '5rem',
      omit: false,
      selector: (row, i) => i + 1,
    },

    {
      name: t('reg_date'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => (row?.registration_date ? moment(row?.registration_date).format('DD-MM-YYYY') : '-'),
    },

    {
      name: t('Salutation'),
      sortable: true,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.salutation || '-',
    },

    {
      name: t('patient_mrn'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },

    {
      name: t('patient_name'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = <Box>{` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}</Box>;
        return <CustomTableCell value={iValue || '-'} />;
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: t('id_iqama_no'),
      sortable: false,
      minWidth: '9rem',
      omit: false,

      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },

    {
      name: t('phone_number'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: t('email_id'),
      sortable: false,
      minWidth: '9rem',
      omit: false,

      cell: (row) => <CustomTableCell value={row?.email || '-'} />,
      selector: (row) => row?.email || '-',
    },
    {
      name: t('id_type'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.id_type || '-',
    },

    {
      name: t('gender'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.gender || '-',
    },

    {
      name: t('date_of_birth'),
      sortable: false,
      minWidth: '9rem',
      omit: false,

      selector: (row) => (row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('hijri_date_of_birth'),
      sortable: false,
      minWidth: '9rem',
      omit: false,

      selector: (row) => row?.hijri_date_of_birth || '-',
    },
    {
      name: t('bill_type'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row.bill_type || '-',
    },
    {
      name: t('reference_mrn'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row.reference_mrn || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.country_information?.name || '-',
    },
    {
      name: t('created_date'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => (row?.created_at ? moment(row?.created_at).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('created_by'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.created_by_information?.name || '-',
    },
    {
      name: t('patient_categorie'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.patient_categorie || '-',
    },
    {
      name: t('religion'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.religion || '-',
    },
    {
      name: t('profession'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.profession || '-',
    },
    {
      name: t('language'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.language || '-',
    },
    {
      name: t('new_born'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.new_born || '-',
    },
    {
      name: t('address'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.address || '-',
      cell: (row) => <CustomTableCell value={row?.address || '-'} />,
    },
    {
      name: t('marital_status'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.marital_status || '-',
    },
    {
      name: t('Location'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.location || '-',
      cell: (row) => <CustomTableCell value={row?.location || '-'} />,
    },
    {
      name: t('referred_by'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.referred_by || '-',
      cell: (row) => <CustomTableCell value={row?.referred_by || '-'} />,
    },
    {
      name: t('blood_group'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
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
      cell: () => <></>,
      maxWidth: '0',
    },
  ];

  const visibleColumns = tableColums.filter((column) => {
    return !omittedColumns?.includes(column?.name);
  });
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
