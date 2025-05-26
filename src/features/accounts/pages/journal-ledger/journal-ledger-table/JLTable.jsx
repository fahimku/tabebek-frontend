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
import { symbolSAR } from 'src/constants/images';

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
      wrap: true,
      minWidth: '20rem',
      cell: (row) => {
        var nameValue = row?.account_code
          ? `${row?.account_code || ''} - ${row?.account_name || ''} (${row?.account_other_name || ''})`
          : '';
        return <CustomTableCell value={nameValue} />;
      },
    },
    {
      name: t('Date'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '7rem',
      cell: (row) => (
        <CustomTableCell value={row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''} />
      ),
      selector: (row) => (row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      selector: (row) => '',
    },
    {
      name: t('Party'),
      sortable: false,
      omit: false,
      wrap: true,
      cell: (row) => row?.party_type_information?.name || '',
      selector: (row) => row?.party_type_information?.name || '',
    },
    {
      name: t('Currency'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '4rem',
      cell: (row) => {
        return <img src={symbolSAR} alt="symbolSAR" width="10px" />;
      },
      selector: (row) => {
        return <img src={symbolSAR} alt="symbolSAR" width="10px" />;
      },
    },
    {
      name: t('Debit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.calculation?.debit) || 0,
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.calculation?.credit) || 0,
    },
    {
      name: t('Balance'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(Number(row?.calculation?.debit || 0) - Number(row?.calculation?.credit || 0)) || 0,
    },
    // {
    //   name: t('Status'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.status || '-',
    // },
    {
      name: (
        <>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1.2rem !important',
              },
            }}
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
        highlightOnHover
        pointerOnHover
        dense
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
