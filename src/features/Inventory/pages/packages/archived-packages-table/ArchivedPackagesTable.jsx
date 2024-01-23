import React, { useCallback, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchivedTableAction from './ArchivedTableAction';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { getDateFormate } from 'src/constants/helper';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { IconButton, Box, Autocomplete, TextField, Button, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteMultiplePackage, RestoreMultiplePackages, assignMultipleInventoryPackages } from '../config/PackagesApi';

const ArchivedPackagesTable = ({
  tableData,
  fetchList,
  filters,
  totalRows,
  loading,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmBU, setIsConfirmBU] = useState(false);
  const [openBU, setOpenBU] = useState(false);
  const [isConfirmMR, setIsConfirmMR] = useState(false);
  const [openMD, setOpenMD] = useState(false);
  const [isConfirmMD, setIsConfirmMD] = useState(false);
  const [openMR, setOpenMR] = useState(false);
  const [toggleCleared, setToggleCleared] = useState(false);

  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);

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
        });
    }
  }, [isConfirmMR]);
  useEffect(() => {
    if (isConfirmBU) {
      dispatch(
        assignMultipleInventoryPackages({
          packages: selectedRows.map(({ id, classification_id }) => {
            return {
              id,
              classification_id,
            };
          }),
          business_unit_id: [selectedOption.id],
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            setToggleCleared(!toggleCleared);
            setOpenBU(false);
          }
        });
    }
  }, [isConfirmBU]);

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
      <Box sx={{ width: '27rem', display: 'flex', justifyContent: 'space-between' }}>
        <Autocomplete
          size="small"
          value={selectedOption}
          sx={{ width: '13rem' }}
          onChange={(event, newValue) => {
            setSelectedOption(newValue);
            if (newValue) {
              setOpenBU(true);
            }
          }}
          options={logedinBusinessunitList}
          getOptionLabel={(option) => option.name}
          renderInput={(params) => (
            <TextField {...params} label="Select Business Unit" InputLabelProps={{ shrink: true }} />
          )}
        />
        <Button sx={{ widht: '15rem' }} variant="outlined" onClick={handleRestoreAll}>
          Restore All
        </Button>
        <Button sx={{ widht: '15rem' }} variant="outlined" onClick={handleDeleteAll}>
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption]
  );

  return (
    <>
      {filters}
      <DataTable
        title={' '}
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
      {openBU && (
        <MuiModal text2={'Assign'} size="xs" open={openBU} close={() => setOpenBU(false)} isdelete={setIsConfirmBU}>
          <Typography align="center">{t('Are you sure to assign selected packages to this business unit?')}</Typography>
        </MuiModal>
      )}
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
