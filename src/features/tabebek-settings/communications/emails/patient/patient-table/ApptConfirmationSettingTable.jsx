import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ApptConfirmationTableAction from './ApptConfirmationTableAction';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const ApptConfirmationSettingTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
    },
    // {
    //   name: 'Associated Appointment Types',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '-',
    // },
    {
      name: 'Action',
      cell: (row) => <ApptConfirmationTableAction size="small" row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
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
    </>
  );
};

export default ApptConfirmationSettingTable;
