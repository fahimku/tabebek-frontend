import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchivedTableAction from './ArchivedTableAction';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { getDateFormate } from 'src/constants/helper';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { IconButton } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';

const ArchivedPackagesTable = ({ tableData, filters, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const tableColums = [
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Link className={'styledLink'} to={`/services/packages/update/${row?.id}`}>
          {'PKG - ' + row?.code}
        </Link>
      ),
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Description',
      width: '14.0625rem',
      sortable: false,
      omit: false,
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Start Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.start_date ? getDateFormate(new Date(row?.start_date)) : ''),
    },
    {
      name: 'End Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.end_date ? getDateFormate(new Date(row?.end_date)) : ''),
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || '',
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setOpen(!open);
          }}
        >
          <SettingsIcon />
        </IconButton>
      ),
      cell: (row, index) => <ArchivedTableAction index={index} selectedItem={row} />,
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

  const handleRowSelected = useCallback((state) => {
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'checkUnCheckList',
    //     selectedRows: state.selectedRows,
    //   })
    // );
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'cashEdit',
    //   })
    // );
  }, []);

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Package Code', 'Other Code']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ArchivedPackagesTable;
