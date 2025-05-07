import React, { useCallback, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchivedTableAction from './ArchivedTableAction';
import DataTable from 'react-data-table-component';

import { getDateFormate } from 'src/constants/helper';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { IconButton, Box, Button, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteMultiplePackage, RestoreMultiplePackages } from '../config/PackagesApi';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const ArchivedPackagesTable = ({ tableData, fetchList, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isConfirmMR, setIsConfirmMR] = useState(false);
  const [openMD, setOpenMD] = useState(false);
  const [isConfirmMD, setIsConfirmMD] = useState(false);
  const [openMR, setOpenMR] = useState(false);
  const [toggleCleared, setToggleCleared] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isConfirmMD) {
      dispatch(
        DeleteMultiplePackage({
          package_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
          type: 'forceDelete',
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            setOpenMD(false);
            setToggleCleared(!toggleCleared);
            setSelectedRows([]);
            fetchList();
          }
          setIsConfirmMD(false);
        });
    }
  }, [isConfirmMD]);

  useEffect(() => {
    if (isConfirmMR) {
      dispatch(
        RestoreMultiplePackages({
          package_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) setOpenMR(false);
          setToggleCleared(!toggleCleared);
          setSelectedRows([]);
          fetchList();
          setIsConfirmMR(false);
        });
    }
  }, [isConfirmMR]);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => <b>{`${index + 1}.`}</b>,
    },
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Link className={'styledLink'} to={`/services/packages/update/${row?.id}`}>
          {'PKG - ' + row?.code}
        </Link>
      ),
      width: '9rem',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
      width: '8rem',
    },
    {
      name: 'Description',
      width: '14.0625rem',
      sortable: false,
      omit: false,
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
      width: '8rem',
    },
    {
      name: 'Start Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.start_date ? getDateFormate(new Date(row?.start_date)) : ''),
      // width:"8rem",
    },
    {
      name: 'End Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.end_date ? getDateFormate(new Date(row?.end_date)) : ''),
      // width:"8rem",
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '',
      width: '9rem',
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

  const handleRestoreAll = () => {
    setOpenMR(true);
  };
  const handleDeleteAll = () => {
    setOpenMD(true);
  };

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '15rem', gap: 1, display: 'flex', justifyContent: 'space-between' }}>
        <Button sx={{ width: '15rem' }} variant="outlined" onClick={handleRestoreAll}>
          Restore All
        </Button>
        <Button sx={{ width: '15rem' }} variant="outlined" onClick={handleDeleteAll}>
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows]
  );

  return (
    <>
      <DataTable
        title={selectedRows?.length > 0 ? ' ' : ''}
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
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        clearSelectedRows={toggleCleared}
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
        contextActions={contextActions}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Package Code', 'Other Code']}
        handleCheckboxChange={handleCheckboxChange}
      />
      {openMR && (
        <MuiModal size="xs" text2="Restore" open={openMR} close={() => setOpenMR(false)} isdelete={setIsConfirmMR}>
          <Typography align="center">{t('Are you sure you want to restore selected packages ?')}</Typography>
        </MuiModal>
      )}
      {openMD && (
        <MuiModal size="xs" open={openMD} close={() => setOpenMD(false)} isdelete={setIsConfirmMD}>
          <Typography align="center">{t('Are you sure you want to delete selected packages ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ArchivedPackagesTable;
