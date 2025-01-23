import React, { useCallback, useState } from 'react';
import { t } from 'i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import JLTableTreeView from './JLTableTreeView';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { IconButton } from '@mui/material';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import SettingsIcon from '@mui/icons-material/Settings';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import JLNestedTable from './JLNestedTable';

const JLTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { JLView } = useSelector((state) => state.JournalLedgerSlice);

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.account_code || ''}` || ''} />,
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.account_name} />,
      selector: (row) => row?.account_name || '',
    },
    {
      name: t('Debit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.calculation?.debit_amount) || 0,
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.calculation?.credit_amount) || 0,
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
      omit: false,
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

  const ExpandedComponent = useCallback(({ data }) => <JLNestedTable selectedItem={data} />, []);

  return (
    <>
      {/* <JLTableTreeView /> */}

      <StyledDataTable
        title=""
        columns={visibleColumns}
        data={tableData || []}
        direction="auto"
        responsive
        subHeaderAlign="right"
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        fixedHeader
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default JLTable;
