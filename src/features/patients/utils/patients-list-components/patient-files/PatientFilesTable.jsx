import { Box, IconButton, Tooltip, Typography } from '@mui/material';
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
import { IqamaDisplay, PhoneDisplay } from 'src/components/display-components/PhoneDisplay';
import { EmailDisplay } from 'src/components/display-components/EmailDisplay';
import PatientCompleteProfileRange from './PatientCompleteProfileRange';
import MuiChip from 'src/components/form/MuiChip';
import { t } from 'i18next';

const PatientFilesTable = ({
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const UserStatus = ({ info }) => {
    const status =
      info?.patient_settings !== null ? (info?.patient_settings?.in_active ? 'In Active' : 'Active') : 'Active';
    console.log({ status: info?.patient_settings?.in_active });
    var color = '';
    var bgColor = '';
    if (status === 'Active') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else if (status === 'In Active') {
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)';
    } else {
      color = 'rgb(99, 115, 129)';
      bgColor = 'rgba(145, 158, 171, 0.16)';
    }

    return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
  };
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
    'File Merge',
    'Marital status',
  ]);

  const PatientName = ({ row }) => {
    const handlePatientNavigate = () => {
      // dispatch(
      //   handlePatientActivityLogs({
      //     value: 'user 123 view this patient.',
      //   })
      // );
      if (!row?.merge_file_status) {
        navigate(`update/${row?.id}`);
      }
    };
    var str1 = `${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
    var str2 = `${row?.patient_mrn} - ${row?.full_name || ''}`;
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
        <Tooltip placement="left" title={row?.full_name ? str2 : str1}>
          <span>{row?.full_name ? str2 : str1}</span>
        </Tooltip>
      </Typography>
    );
    return (
      <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', gap: 1 }}>
        <CustomTableCell value={name} />
        <PatientCompleteProfileRange row={row} />
      </Box>
    );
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
      width: '10rem',
    },
    {
      name: 'Last Name',
      sortable: false,
      omit: false,
      grow: 1,
      selector: (row) => row?.family_name || '-',
      width: '10rem',
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      omit: false,
      grow: 1,
      cell: (row) => (
        <CustomTableCell
          value={<IqamaDisplay iqama={row?.iqama_id_no} hasPermission={row?.patient_settings?.is_active_access} />}
        />
      ),
      selector: (row) => row?.iqama_id_no || '-',
      width: '10rem',
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      grow: 1,
      selector: (row) => row?.gender || '-',
      width: '9rem',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      wrap: true,
      selector: (row) => row?.nationality || '',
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
      width: '9rem',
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
      width: '13rem',
    },
    {
      name: 'Date of birth',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.date_of_birth || '-',
      width: '13rem',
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
      width: '12rem',
    },
    {
      name: 'Registration Date',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.registration_date).format('DD-MM-YYYY') || '-',
      width: '13rem',
    },
    {
      name: 'Referred By',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.referred_by || '-',
      width: '12rem',
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => <UserStatus info={row} />,
      width: '15rem',
    },
    {
      name: 'File Merge',
      sortable: false,
      omit: false,
      selector: (row) => (row?.merge_file_status ? 'Yes' : 'No'),
    },
    {
      name: 'Location',
      sortable: false,
      omit: false,
      selector: (row) => row?.location || '-',
      width: '12rem',
    },
    {
      name: 'Blood group',
      sortable: false,
      omit: false,
      minWidth: '7rem',
      selector: (row) => row?.blood_group || '-',
      width: '13rem',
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
      width: '12rem',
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
