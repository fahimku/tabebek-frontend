import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ApptConfirmationTableAction from './ApptConfirmationTableAction';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleApptConfirmFormEdit, handleApptFormType } from '../../config/CommunicationsEmailSettingSlice';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';

const ApptConfirmationSettingTable = ({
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
    dispatch(handleApptFormType(row?.type));
    dispatch(handleApptConfirmFormEdit(row));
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
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <ApptConfirmationTableAction handleEdit={handleEdit} size="small" row={row} fetchList={fetchList} />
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
        paginationComponent={CustomTablePagination}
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
