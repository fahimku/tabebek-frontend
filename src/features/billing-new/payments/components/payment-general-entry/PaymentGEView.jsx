import moment from 'moment';
import React, { useState } from 'react';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const PaymentGEView = ({ dataList }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  console.log('dataList', dataList);

  const tableColumns = [
    {
      name: 'Account',
      selector: (row) => {
        // var date = moment(row?.posting_date).format('DD-MM-YYYY');
        return row?.isGroupHeader
          ? `Transaction #${row?.transaction_id}`
          : row?.isSummary
            ? 'Total'
            : row?.account_information?.english_name;
      },
      cell: (row) => {
        // var date = moment(row?.posting_date).format('DD-MM-YYYY');
        if (row?.isGroupHeader) {
          return <div style={{ fontWeight: 'bold', fontSize: 16 }}>Transaction #{row?.transaction_id}</div>;
        } else if (row?.isSummary) {
          return <strong>Total</strong>;
        } else {
          return row?.account_information?.english_name;
        }
      },
      style: (row) =>
        row?.isGroupHeader
          ? { fontWeight: 'bold', fontSize: 16, backgroundColor: '#f0f0f0' }
          : row?.isSummary
            ? { fontWeight: 'bold', backgroundColor: '#e8f5e9' }
            : {},
    },
    {
      name: 'Debit',
      selector: (row) => (row?.isGroupHeader || row?.isSummary ? row?.debit : row?.debit),
      cell: (row) => {
        var dbitAmt = (row?.debit || 0)?.toFixed(2) || 0;
        return row?.isGroupHeader ? '' : <>{row?.isSummary ? <strong>{dbitAmt}</strong> : dbitAmt}</>;
      },
    },
    {
      name: 'Credit',
      selector: (row) => (row?.isGroupHeader || row?.isSummary ? row?.credit : row?.credit),
      cell: (row) => {
        var creditAmt = (row?.credit || 0)?.toFixed(2) || 0;
        return row?.isGroupHeader ? '' : <>{row?.isSummary ? <strong>{creditAmt}</strong> : creditAmt}</>;
      },
    },
    {
      name: 'Balance',
      selector: (row) => (row?.isGroupHeader || row?.isSummary ? row?.balance : row?.balance),
      cell: (row) => {
        var balanceAmt = (row?.balance || 0)?.toFixed(2) || 0;
        return row?.isGroupHeader ? '' : <>{row?.isSummary ? <strong>{balanceAmt}</strong> : balanceAmt}</>;
      },
    },
  ];

  const visibleColumns = tableColumns?.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns?.includes(columnName)
        ? prevColumns?.filter((col) => col !== columnName)
        : [...prevColumns, columnName]
    );
  };
  return (
    <>
      <StyledDataTable
        columns={visibleColumns}
        data={dataList}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        dense
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PaymentGEView;
