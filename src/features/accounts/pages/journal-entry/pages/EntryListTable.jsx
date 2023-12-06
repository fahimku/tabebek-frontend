import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useSelector } from 'react-redux';
import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import JournalTableAction from './JournalTableAction';
import StatusChip from './StatusChip';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

// import { LinearIndeterminate, customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
// import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';

const JournalDataTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
  setRowsPerPage,
}) => {
  const { journalList } = useSelector((state) => state.JournalSlice);
  const [selectedRows, setSelectedRows] = useState([]);
  const tableColums = [
    {
      name: 'Journal Number',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.entry_status === 'Draft') {
          return row.draft_number;
        } else if (row.entry_status === 'Approved') {
          return row.entry_number;
        }
      },
    },

    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.create_date) {
          const date = new Date(row.create_date);
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${day}-${month}-${year}`;
        }
        return '-';
      },
    },
    {
      name: 'Debit  ',
      sortable: false,
      omit: false,
      selector: (row) => row?.debit,
    },
    {
      name: 'Credit  ',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit,
    },

    // {
    //   name: 'Created',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => `${row?.created_information?.id || '-'} - ${row?.created_information?.name || ''}  `,
    //   fixed: true,
    // },
    {
      name: 'Business Unit ',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_information?.name,
      fixed: true,
    },
    // {
    //   name: 'Entry Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.entry_status,
    //   fixed: true,
    // },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => <StatusChip row={row} />,
      selector: (row) => row?.entry_status,
    },
    {
      name: 'Action',
      //   cell: (row) => <JournalTableAction fetchList={fetchList} size="small" row={row} />,
      cell: (row) => <>israil</>,
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];

  // const ExpandedComponent = ({ data }) => <InvoiceDetailView selectedItem={data} isStatus={false} />;

  const rowSelectCritera = (row) => {
    setSelectedRows(row);
  };

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={journalList}
        pagination
        progressPending={loading}
        paginationComponent={CustomTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        //  expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
        selectableRows
        selectableRowSelected={rowSelectCritera}
      />
    </>
  );
};

export default JournalDataTable;
