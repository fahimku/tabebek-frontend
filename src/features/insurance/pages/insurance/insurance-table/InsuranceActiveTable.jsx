import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Typography } from '@mui/material';
import { HtmlTooltip, dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import InsuranceActiveTableAction from './InsuranceActiveTableAction';
import MuiChip from 'src/components/form/MuiChip';

const InsuranceActiveTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //   const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleStatusPayers = (status) => {
    var color = '';
    var bgColor = '';
    if (status === 'Approved') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else if (status === 'Draft') {
      color = 'rgb(99, 115, 129)';
      bgColor = 'rgba(145, 158, 171, 0.16)';
    } else if (status === 'Cancelled') {
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)';
    }

    return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
  };

  const TableNameField = ({ row }) => {
    const handlePatientNavigate = () => {
      navigate(`payers-edit/${row?.id}`);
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
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {`${`INS - ${row?.code}` || '-'} `}
            </Typography>
          }
        >
          <Typography variant="caption" color="inherit">
            {`${`INS - ${row?.code}` || '-'} `}
          </Typography>
        </HtmlTooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => <TableNameField row={row} />,
      selector: (row) => `INS - ${row?.code}` || '-',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => {
        const iValue = (
          <Box className="styledLink" onClick={() => navigate(`/insurance/update/${row?.id}`)}>
            {row?.name}
          </Box>
        );
        return <CustomTableCell value={iValue} />;
      },
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Provider Code',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={row?.provider_code} />,
      selector: (row) => row?.email || '-',
    },
    {
      name: 'Corporate type',
      sortable: false,
      omit: false,
      grow: 3,
      selector: (row) => row?.company_type || '-',
    },
    {
      name: 'Policy count',
      sortable: false,
      omit: false,
      selector: (row) => row?.policy_count || '-',
    },
    {
      name: 'User count',
      sortable: false,
      omit: false,
      selector: (row) => row?.user_count || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,

      cell: (row) => handleStatusPayers(row?.status),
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
      cell: (row) => <InsuranceActiveTableAction selectedItem={row} />,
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
        progressPending={loading}
        paginationComponent={DataTablePagination}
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
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Name', 'Provider Code']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default InsuranceActiveTable;
