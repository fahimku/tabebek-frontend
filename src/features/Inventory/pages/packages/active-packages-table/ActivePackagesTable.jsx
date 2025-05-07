import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Autocomplete, Box, IconButton, TextField, Button, Typography } from '@mui/material';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ActiveTableAction from './ActiveTableAction';
import DataTable from 'react-data-table-component';

import { getDateFormate } from 'src/constants/helper';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteMultiplePackage, assignMultipleInventoryPackages } from '../config/PackagesApi';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

const ActivePackagesTable = ({ tableData, fetchList, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmBU, setIsConfirmBU] = useState(false);
  const [openBU, setOpenBU] = useState(false);
  const [isConfirmMD, setIsConfirmMD] = useState(false);
  const [openMD, setOpenMD] = useState(false);
  const [toggleCleared, setToggleCleared] = useState(false);

  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((s) => s.HeaderSlice);

  useEffect(() => {
    if (isConfirmMD) {
      dispatch(
        DeleteMultiplePackage({
          package_ids: selectedRows && selectedRows.length > 0 && selectedRows.map(({ id }) => id),
          type: 'delete', // need to confirm with backend
        })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) setOpenMD(false);
          setToggleCleared(!toggleCleared);
          setSelectedRows([]);
          fetchList();
          setIsConfirmMD(false);
        });
    }
  }, [isConfirmMD]);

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
          setToggleCleared(!toggleCleared);
          if (success) {
            setOpenBU(false);
            setSelectedOption('');
          }
          setIsConfirmBU(false);
        });
    }
  }, [isConfirmBU]);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => <b>{`${index + 1}.`}</b>,
    },
    {
      name: t('package_code'),
      sortable: false,
      omit: false,
      selector: (row) => (
        <Link className={'styledLink'} to={`/services/packages/update/${row?.id}`}>
          {'PKG - ' + row?.code}
        </Link>
      ),
    },
    {
      name: t('other_code'),
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: t('discription'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-'} />
      ),
      selector: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: t('start_date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.start_date ? getDateFormate(new Date(row?.start_date)) : ''),
    },
    {
      name: t('end_date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.end_date ? getDateFormate(new Date(row?.end_date)) : ''),
    },
    {
      name: t('classification'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.classification_information?.name || ''} />,
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: t('price'),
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
      cell: (row, index) => <ActiveTableAction index={index} selectedItem={row} fetchList={fetchList} />,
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
    setSelectedRows(state.selectedRows);
  }, []);

  const handleDeleteAll = () => {
    setOpenMD(true);
  };

  const contextActions = useMemo(
    () => (
      <Box sx={{ width: '20rem', display: 'flex', justifyContent: 'space-between' }}>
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
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => (
            <TextField {...params} label="Assigned To Business Unit" InputLabelProps={{ shrink: true }} />
          )}
        />
        <Button sx={{ width: '15rem' }} variant="outlined" onClick={handleDeleteAll}>
          Delete All
        </Button>
      </Box>
    ),
    [selectedRows, selectedOption]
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
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
        contextActions={contextActions}
        clearSelectedRows={toggleCleared}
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
      {openMD && (
        <MuiModal size="xs" open={openMD} close={() => setOpenMD(false)} isdelete={setIsConfirmMD}>
          <Typography align="center">{t('Are you sure you want to delete selected packages ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ActivePackagesTable;
