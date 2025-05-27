import React, { useState } from 'react';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import LevelTableAction from './LevelTableAction';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { t } from 'i18next';
import { Box, IconButton } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import AddUpdateAccountLevel from '../AddUpdateAccountLevel';

const LevelTable = ({ filters, tableData }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [row, setRow] = useState(null);

  const handleNavigate = (row) => {
    setRow(row);
    setShow(true);
    // Navigate to the level details page
    // Assuming you have a route set up for level details
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      maxWidth: '200px',
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {`LVL - ${row?.level_number}`}
          </Box>
        );
      },
      selector: (row) => `LVL - ${row?.level_number}`,
    },
    {
      name: 'Level',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.level} / ${row?.arabic_level}`,
    },
    {
      name: 'Level Length',
      sortable: false,
      omit: false,
      selector: (row) => row?.length,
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
      cell: (row) => <LevelTableAction row={row} />,
      allowOverflow: true,
      button: true,
      width: '56px',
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
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        dense
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('Level'), t('Level Length')]}
        handleCheckboxChange={handleCheckboxChange}
      />
      {show && <AddUpdateAccountLevel open={show} close={() => setShow(false)} item={row} />}
    </>
  );
};

export default LevelTable;
