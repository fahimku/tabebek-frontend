import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import AccountsTableAction from './components/AccountsTableAction';
import DataTable from 'react-data-table-component';

const columns = [
  {
    name: 'Account Name',
    sortable: true,
    maxWidth: '25rem',
    wrap: true,
    cell: (row) => `${row?.account_code} - ${row?.english_name}`,
    selector: (row) => `${row?.account_code} - ${row?.english_name}`,
  },
  {
    name: 'Type',
    maxWidth: '200px',
    sortable: true,
    selector: (row) => row?.account_category_information?.account_category,
  },
  {
    name: 'Description',
    wrap: true,
    selector: (row) => row?.description,
  },
  {
    name: 'Debit',
    selector: (row) => 0.0,
    center: true,
    maxWidth: '200px',
  },
  {
    name: 'Credit',
    selector: (row) => 0.0,
    center: true,
    maxWidth: '200px',
  },
  {
    name: 'Balance',
    selector: (row) => 0.0,
    center: true,
    maxWidth: '200px',
  },
  {
    name: 'Actions',
    cell: (row) => {
      return <AccountsTableAction row={row} />;
    },
    center: true,
  },
];

const RowChildrenTable = ({ childrenData }) => {
  if (!childrenData || childrenData.length === 0) return null;

  return (
    <div style={{ marginLeft: '20px', marginTop: '10px' }}>
      <DataTable
        columns={columns}
        data={childrenData}
        noHeader
        dense
        highlightOnHover
        noTableHead
        // customStyles={{
        //   expanderCell: {
        //     style: {
        //       visibility: 'hidden',
        //     },
        //   },
        // }}
        expandableRows
        expandableRowsComponent={({ data }) => <RowChildrenTable childrenData={data.children_recursive} />}
      />
    </div>
  );
};

const TreeDataTable = ({ data }) => {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination
      dense
      highlightOnHover
      expandableRows
      expandableRowsComponent={({ data }) => <RowChildrenTable childrenData={data.children_recursive} />}
    />
  );
};

export default TreeDataTable;
