import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import IncentivePlanModal from '../IncentivePlanModal';

const IncentiveContractualHrsTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const tableColums = [
    {
      name: 'Employee Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.doctor_name}>
          <span>{row?.doctor_name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Contractual Hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.contractualHour,
    },
    {
      name: 'Working Days',
      sortable: false,
      omit: false,
      selector: (row) => row?.workingDays || '-',
    },
    {
      name: 'Total Working hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.workingHour || '-',
    },
    {
      name: 'Schedule/Booked Hours',
      sortable: false,
      omit: false,
      selector: (row) => row?.bookedHour || '-',
    },
    {
      name: 'Schedule/Booked %',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.bookedPresentage) || '-',
    },
    {
      name: 'Incentive Plan',
      sortable: false,
      omit: false,
      selector: (row) => <IncentivePlanModal planName={row?.incentive_name} planList={row?.incentive_plan} />,
    },
    {
      name: 'Incentive Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.incentivePlanDescription,
    },
    {
      name: 'Incentive Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.incentivePlanAmount),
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
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        fixedHeaderScrollHeight="600px"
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

export default IncentiveContractualHrsTable;
