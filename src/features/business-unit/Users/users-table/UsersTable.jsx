import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Tooltip } from '@mui/material';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import UsersTableAction from './UsersTableAction';
import { UserCloneStatus } from '../config/UsersSlice';

const UsersTable = ({ tableData, setSearch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [omittedColumns, setOmittedColumns] = useState(['Other Name', 'Phone', 'Nationality', 'Reg. No.']);
  const [open, setOpen] = useState(false);

  const tableColums = [
    // {
    //   name: 'No.',
    //   sortable: false,
    //   omit: false,
    //   minWidth: '10px',
    //   selector: (_, index) => index + 1,
    // },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      grow: 4,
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
    },
    {
      name: 'Other Name',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={row?.other_name} />,
      selector: (row) => row?.other_name || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={row?.phone} />,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'E-mail',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={row?.email} />,
      selector: (row) => row?.email || '-',
    },
    {
      name: 'Contact',
      sortable: false,
      omit: false,
      grow: 3,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      grow: 3,
      selector: (row) => row?.national_id || '-',
    },
    {
      name: 'Reg. No.',
      sortable: false,
      omit: false,
      grow: 3,
      selector: (row) => row?.registration_no || '-',
    },
    {
      name: 'Role',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.role} />,
      selector: (row) => row?.role || '-',
    },
    {
      name: 'Post User',
      sortable: false,
      omit: false,
      selector: (row) => row?.user_type || '-',
    },
    {
      name: 'Last Login',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.last_login} />,
      selector: (row) => row?.last_login || '-',
    },
    {
      name: '2FA',
      sortable: false,
      omit: false,
      selector: (row) => row?.factor_authentication || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => row?.status || '',
      style: {
        minWidth: '0 !important',
      },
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
