import React, { useState } from 'react';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const PaymentGeneralEntryTable = () => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const tableColumns = [
    {
      name: 'Posting Date',
      sortable: false,
      selector: (row) => row?.name || '-',
    },

    {
      name: 'Account',
      sortable: false,
      selector: (row) => row?.status || '-',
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
        // title={' '}
        columns={visibleColumns}
        data={[]}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PaymentGeneralEntryTable;
