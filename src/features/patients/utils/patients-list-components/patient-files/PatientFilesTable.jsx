import { IconButton, Tooltip, Typography } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientFilesAction from './PatientFilesAction';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';
import { PhoneDisplay } from 'src/components/display-components/PhoneDisplay';
import { EmailDisplay } from 'src/components/display-components/EmailDisplay';

const PatientFilesTable = ({
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'Branch',
    'Creditor Company',
    'Registration Date',
    'Referred By',
    'Location',
    'Blood group',
    'Religion',
    'Profession',
    'Language',
    'Marital status',
  ]);

  const PatientName = ({ row }) => {
    const handlePatientNavigate = () => {
      // dispatch(
      //   handlePatientActivityLogs({
      //     value: 'user 123 view this patient.',
      //   })
      // );
      navigate(`update/${row?.id}`);
    };
    const name = (
      <Typography
        component="p"
        sx={{
          fontSize: '14px',
          fontWeight: '600',
          ':hover': {
            color: (t) => t.palette.primary.main,
            cursor: 'pointer',
          },
        }}
        onClick={() => handlePatientNavigate()}
      >
        <Tooltip
          placement="left"
          title={`${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`}
        >
          <span>{`${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${
            row?.family_name || ''
          }`}</span>
        </Tooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };

  const tableColums = [
    {
      name: 'Full Name',
      sortable: false,
      omit: false,
      minWidth: '20rem',
      cell: (row) => <PatientName row={row} />,
      selector: (row) => {
        `${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
      },
    },
    {
      name: 'First Name',
      sortable: false,
      omit: false,
      grow: 1,
      selector: (row) => row?.first_name || '-',
    },
    {
      name: 'Last Name',
      sortable: false,
      omit: false,
      grow: 1,
      selector: (row) => row?.family_name || '-',
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      omit: false,
      grow: 1,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no} />,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      grow: 1,
      selector: (row) => row?.gender || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => (
        <CustomTableCell
          value={<PhoneDisplay phoneNumber={row?.phone} hasPermission={row?.patient_settings?.is_active_access} />}
        />
      ),
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => <CustomTableCell value={row?.nationality} />,
      selector: (row) => row?.nationality || '-',
    },
    {
      name: 'Email',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => (
        <CustomTableCell
          value={<EmailDisplay email={row?.email} hasPermission={row?.patient_settings?.is_active_access} />}
        />
      ),
      selector: (row) => row?.email || '-',
    },
    {
      name: 'Date of birth',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.date_of_birth || '-',
    },
    {
      name: 'hijri date of birth',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.hijri_date_of_birth || '-',
    },
    {
      name: 'Patient category',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.patient_categorie || '-',
    },
    {
      name: 'Bill type',
      sortable: false,
      omit: false,
      selector: (row) => row?.bill_type || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.branch} />,
      selector: (row) => row?.branch || '-',
    },
    {
      name: 'Creditor Company',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.creditor_company || '-',
    },
    {
      name: 'Reference MRN',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => <CustomTableCell value={row?.reference_mrn} />,
      selector: (row) => row?.reference_mrn || '-',
    },
    {
      name: 'Registration Date',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.registration_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Referred By',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.referred_by || '-',
    },
    {
      name: 'Location',
      sortable: false,
      omit: false,
      selector: (row) => row?.location || '-',
    },
    {
      name: 'Blood group',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.blood_group || '-',
    },
    {
      name: 'Religion',
      sortable: false,
      omit: false,
      selector: (row) => row?.religion || '-',
    },
    {
      name: 'Profession',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.profession} />,
      selector: (row) => row?.profession || '-',
    },
    {
      name: 'Language',
      sortable: false,
      omit: false,
      selector: (row) => row?.language || '-',
    },
    {
      name: 'Marital status',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      selector: (row) => row?.marital_Status || '-',
    },
    // {
    //   name: 'Next appointment',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.date_of_birth,
    // },
    // {
    //   name: 'Last Appointment',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.date_of_birth,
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
      sortable: false,
      omit: false,
      cell: (row) => <PatientFilesAction size="small" row={row} fetchList={fetchList} />,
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
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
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
        preDisabled={['Patient', 'Gender', 'Phone', 'Date of birth']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientFilesTable;
