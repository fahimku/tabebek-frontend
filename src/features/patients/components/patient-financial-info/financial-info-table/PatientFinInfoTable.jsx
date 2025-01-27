import { Grid, IconButton, Typography } from '@mui/material';
import React, { useState } from 'react';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import PatientFinInfoTableAction from './PatientFinInfoTableAction';
import { Print, Settings } from '@mui/icons-material';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const PatientFinInfoTable = ({ tableData, loading }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColumns = [
    {
      name: 'Sr.',
      sortable: false,
      omit: false,
      selector: (row, index) => `${index + 1 ?? '-'} ` || '-',
    },
    {
      name: 'Business Unit',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.business_unit || ''} `} />,
      selector: (row) => row?.business_unit || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.date || ''} `} />,
      selector: (row) => row?.date || '-',
    },
    {
      name: 'Transaction',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.transaction || ''} `} />,
      selector: (row) => row?.transaction || '-',
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) => {
        var debitTotal = debitTotal + row?.debit === '' ? 0 : row?.debit;
        return (
          <Typography variant="caption" color="red">
            {fNumber(debitTotal)}
          </Typography>
        );
      },
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        var creditTotal = creditTotal + row?.credit === '' ? 0 : row?.credit;
        return (
          <Typography
            variant="caption"
            sx={{
              color: '#008000',
            }}
          >
            {fNumber(row?.credit)}
          </Typography>
        );
      },
    },
    {
      name: 'Balance',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        var balanceTotal = balanceTotal + row?.balance === '' ? 0 : row?.balance;
        return (
          <Typography
            variant="caption"
            sx={{
              color: row?.balance?.includes('(') || row?.balance?.includes(')') ? '#008000' : 'red',
            }}
          >
            {row?.balance || 0}
          </Typography>
        );
      },
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setOpen(!open);
          }}
        >
          <Settings />
        </IconButton>
      ),
      button: true,
      allowOverflow: true,
      selector: (row) => <PatientFinInfoTableAction />,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Grid item xs={12}>
        <StyledDataTable
          data={tableData || []}
          columns={visibleColumns}
          // pagination
          // loading={loading}
          // paginationComponent={DataTablePagination}
          // paginationTotalRows={patientFinantialInfoList?.total_rows}
          // progressComponent={<LinearIndeterminate />}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={[]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Grid>
    </>
  );
};

export default PatientFinInfoTable;
