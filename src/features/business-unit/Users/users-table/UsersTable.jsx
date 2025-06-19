import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton } from '@mui/material';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import UsersTableAction from './UsersTableAction';
import { UserCloneStatus } from '../config/UsersSlice';
import MuiChip from 'src/components/form/MuiChip';
import { t } from 'i18next';

const UserStatus = ({ status }) => {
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

const UsersTable = ({ tableData, setSearch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [omittedColumns, setOmittedColumns] = useState(['Other Name', 'Nationality', 'Registration No.']);
  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (row, index) => <b>{`${row?.serial_no}.`}</b>,
    },
    {
      name: t('name'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              if (row?.user_type !== 'Company') {
                dispatch(UserCloneStatus(row?.id));
                navigate(`/users/update/${row.id}`);
              }
            }}
          >
            {row?.name}
          </Box>
        );
        return <CustomTableCell value={iValue} />;
      },
      selector: (row) => row?.name || '-',
      width: '20rem',
    },
    {
      name: t('other_name'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.other_name} />,
      selector: (row) => row?.other_name || '-',
      width: '16rem',
    },
    {
      name: t('email'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.email} />,
      selector: (row) => row?.email || '-',
      width: '18rem',
    },
    {
      name: t('phone_number'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.phone} />,
      selector: (row) => row?.phone || '-',
      width: '20rem',
    },
    // {
    //   name: 'Contact',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.phone || '-',
    // },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      selector: (row) => row?.national_id || '-',
      width: '13rem',
    },
    {
      name: t('registration_no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.registration_no || '-',
      width: '20rem',
    },
    {
      name: t('role'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.role} />,
      selector: (row) => row?.role || '-',
      width: '12rem',
    },
    // {
    //   name: 'Post User',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.user_type || '-',
    // },
    {
      name: t('last_login'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.last_login} />,
      selector: (row) => row?.last_login || '-',
      width: '14rem',
    },
    {
      name: t('2fa'),
      sortable: false,
      omit: false,
      selector: (row) => row?.factor_authentication || '-',
      width: '13rem',
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => <UserStatus status={row?.status} />,
      width: '15rem',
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
      cell: (row) => <UsersTableAction selectedItem={row} setSearch={setSearch} />,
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
        progressComponent={<LinearIndeterminate />}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['name', 'E-mail']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default UsersTable;
