import DataTable from 'react-data-table-component';
import NestedExpandableRow from './NestedExpandableRow';

const columns = [
  { name: 'Code', selector: (row) => row.code || 0 },
  { name: 'Date', selector: (row) => row.date || 0 },
  { name: 'Party', selector: (row) => row.party || 0 },
  // ...other columns
];

const MainTable = ({ tableData }) => {
  return (
    <DataTable columns={columns} data={tableData} expandableRows expandableRowsComponent={NestedExpandableRow} pagination />
  );
};
export default MainTable;
