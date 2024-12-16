import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ApptConfirmationTableAction from './ApptConfirmationTableAction';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { ApptSmsStatusClone, handleApptConfirmFormEdit, handleApptFormType } from '../../config/CommunicationsSmsSettingSlice';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';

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
  const handleClone = (row) => {
    dispatch(handleApptFormType(row?.type));
    dispatch(ApptSmsStatusClone(row));
  };
  const tableColums = [
    {
      name: t('name'),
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
      name: t('business_unit'),
      sortable: false,
      omit: false,
      selector: (row) => row?.businessUnit || '-',
      cell: (row) => <CustomTableCell value={row?.businessUnit || ''} />,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_status_information?.name || '-',
    },
    {
      name: t('action'),
      cell: (row) => (
        <ApptConfirmationTableAction handleClone={handleClone} handleEdit={handleEdit} size="small" row={row} fetchList={fetchList} />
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

export default ApptConfirmationSettingTable;
