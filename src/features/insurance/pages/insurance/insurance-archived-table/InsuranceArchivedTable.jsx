import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { IconButton } from '@mui/material';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import InsuranceArchivedTableAction from './InsuranceArchivedTableAction';

const InsuranceArchivedTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => `INS - ${row?.code}` || '-',
      selector: (row) => `INS - ${row?.code}` || '-',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => row?.name,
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
      cell: (row) => row?.status || '',
      style: {
        minWidth: '0 !important',
        color: 'red',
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
      cell: (row) => <InsuranceArchivedTableAction selectedItem={row} />,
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

export default InsuranceArchivedTable;
