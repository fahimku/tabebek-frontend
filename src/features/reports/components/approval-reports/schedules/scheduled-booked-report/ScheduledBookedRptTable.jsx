import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const ScheduledBookedRptTable = ({ tableData, filters, loading }) => {
  const tableColums = [
    {
      name: 'Specialist / Doctor Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.doctor_name}>
          <span>{row?.doctor_name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Scheduled hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.scheduledHour || '-',
    },
    {
      name: 'Booked Hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.bookedHour || '-',
    },
    {
      name: 'Booked(%)',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.bookedPresentage) || 0,
    },
    {
      name: 'Total Bookings',
      sortable: false,
      omit: false,
      selector: (row) => row?.bookingCount || '-',
    },
    {
      name: 'White Hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.whiteHour || '-',
    },
    {
      name: 'White Hours(%)',
      sortable: false,
      omit: false,
      selector: (row) => row?.whitePresentage || '-',
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        // paginationServer
        // paginationTotalRows={totalRows}
        // onChangeRowsPerPage={handlePerRowsChange}
        // onChangePage={handlePageChange}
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

export default ScheduledBookedRptTable;
