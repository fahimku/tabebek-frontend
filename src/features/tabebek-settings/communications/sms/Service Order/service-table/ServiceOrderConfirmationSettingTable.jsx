import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import WelcomeConfirmationTableAction from './ServiceOrderConfirmationTableAction';
import { ApptSmsStatusClone, handleApptFormType, handleWelcomeFormEdit } from '../../config/CommunicationsSmsSettingSlice';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ServiceOrderConfirmationTableAction from './ServiceOrderConfirmationTableAction';

const ServiceOrderConfirmationSettingTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const handleEdit = (row) => {
    dispatch(handleApptFormType('ServiceOrder'));
    dispatch(handleWelcomeFormEdit(row));
  };
  const handleClone = (row) => {
    dispatch(handleApptFormType('ServiceOrder'));
    dispatch(ApptSmsStatusClone(row));
  };
  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '-',
      cell: (row) => (
        <Box className="styledLink" onClick={() => handleEdit(row)}>
          {row?.name || '-'}
        </Box>
      ),
    },
    {
      name: 'Business Unit',
      sortable: false,
      omit: false,
      selector: (row) => row?.businessUnit || '-',
      cell: (row) => <CustomTableCell value={row?.businessUnit || ''} />,
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '-',
    },
    {
      name: 'Section',
      sortable: false,
      omit: false,
      selector: (row) => row?.user_type || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.status || '-',
    },

    {
      name: 'Action',
      cell: (row) => (
        <ServiceOrderConfirmationTableAction handleClone={handleClone} size="small" handleEdit={handleEdit} row={row} fetchList={fetchList} />
      ),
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

export default ServiceOrderConfirmationSettingTable;
