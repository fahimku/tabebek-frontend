import { Grid, IconButton, Typography } from '@mui/material';
import React, { useCallback, useState } from 'react';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import PatientFinInfoTableAction from './PatientFinInfoTableAction';
import { Print, Settings } from '@mui/icons-material';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import moment from 'moment';
import PatientFinInfoNestedTable from './PatientFinInfoNestedTable';
import { getFixedAmount } from 'src/constants/helper';

const PatientFinInfoTable = ({ tableData, loading }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const FinancialTrnscText = ({ row }) => {
    var str = '';
    if (row?.transaction_type === 'Invoice') {
      str = `Invoice No. ${row?.code} `;
    } else if (row?.transaction_type === 'Receipt') {
      // var valuestr =
      //   row?.invoice_receipt?.length > 0
      //     ? `(${row?.invoice_receipt?.map((i) => `Invoice No. ${i?.code || ''}`).toString()})`
      //     : `(${row?.service_order_receipts?.map((i) => `Service Order No. ${i?.order_number || ''}`).toString()})`;
      str = `Receipt No. ${row?.code}`;
    }
    else if (row?.transaction_type === 'Transfer Amount') {
      str = `Balance Transfer to. ${row?.patient_mrn ? row?.patient_mrn + " - ": ""}
      ${row?.first_name ? row?.first_name : ""} 
      ${row?.middle_name ? row?.middle_name : ""} 
      ${row?.family_name ? row?.family_name : ""}`;
    }
    else if (row?.transaction_type === 'Receive Amount') {
      str = `Balance Transfer from. ${row?.patient_mrn ? row?.patient_mrn + " - ": ""}
      ${row?.first_name ? row?.first_name : ""} 
      ${row?.middle_name ? row?.middle_name : ""} 
      ${row?.family_name ? row?.family_name : ""}`;
    }
    else if (row?.transaction_type === 'Debit Opening Balance') {
      str = `${row?.opening_balance_description ? row?.opening_balance_description : ""}`;
    }
    else if (row?.transaction_type === 'Credit Opening Balance') {
      str = `${row?.opening_balance_description ? row?.opening_balance_description : ""}`;
    }
    var fullStr = (
      <>
        {/* <span>{row?.transaction_type}</span>
        <br /> */}
        <span>{str}</span>
      </>
    );
    return <CustomTableCell value={fullStr} />;
  };
  const truncateToSixDecimals = (num) => {
    if (Math.abs(num) < 0.000001) return 0;
    return Math.floor(num * 1000000) / 1000000; // Truncates without rounding
  };

  const getFixedAmountBalance = (num) => {
    if (num === 0) return 0;
    return truncateToSixDecimals(num).toFixed(2); // Ensures display format
  };
  const tableColumns = [
    {
      name: '#',
      sortable: false,
      omit: false,
      maxWidth: '80px',
      selector: (row, index) => `${index + 1}. `,
    },
    {
      name: 'Business Unit',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.business_unit_information?.name || '-'} `} />,
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'} />,
      selector: (row) => row?.create_date || '-',
    },
    {
      name: 'Transaction',
      sortable: false,
      omit: false,
      cell: (row) => <FinancialTrnscText row={row} />,
      selector: (row) => row?.transaction_type || '-',
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) => {
        var debitTotal = row?.type === 'Debit' ? row?.amount : 0;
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
        var creditTotal = row?.type === 'Credit' ? row?.amount : 0;
        return (
          <Typography
            variant="caption"
            sx={{
              color: '#008000',
            }}
          >
            {fNumber(creditTotal)}
          </Typography>
        );
      },
    },
    {
      name: 'Balance',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        // var balanceTotal = balanceTotal + row?.balance === '' ? 0 : row?.balance;        
        const balanceValue = row?.balance === '' ? 0 : truncateToSixDecimals(row?.balance);
        
        return (
          <Typography
            variant="caption"
            sx={{
              // color: row?.balance < 0 ? '#008000' : 'red',
              color: balanceValue < 0 ? '#008000' : 'red',
            }}
          >
            {balanceValue < 0 ? `(${Math.abs(getFixedAmountBalance(balanceValue))})` : getFixedAmountBalance(balanceValue)}
            {/* {row?.balance < 0 ? `(${Math.abs(getFixedAmount(row?.balance))})` : getFixedAmount(row?.balance)} */}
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

  const ExpandedComponent = useCallback(({ data }) => <PatientFinInfoNestedTable selectedItem={data} />, []);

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
          expandableRows
          expandableRowsComponent={ExpandedComponent}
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
