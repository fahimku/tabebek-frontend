import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import WhatsAppConfirmationTableAction from './WhatsAppConfirmationTableAction';
import { useDispatch } from 'react-redux';
import { ApptCloneStatus, handleApptFormType, handleWhatsAppFormEdit } from '../../config/CommunicationsEmailSettingSlice';
import { Box } from '@mui/material';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';

const WhatsAppConfirmationSettingTable = ({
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
    dispatch(handleApptFormType('WhatsApp'));
    dispatch(handleWhatsAppFormEdit(row));
  };
  const handleClone = row => {
    dispatch(handleApptFormType('WhatsApp'));
    dispatch(ApptCloneStatus(row));
  }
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
      name: t('type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.user_type || '-',
    },

    {
      name: t('action'),
      cell: (row) => (
        <WhatsAppConfirmationTableAction handleClone={handleClone} size="small" handleEdit={handleEdit} row={row} fetchList={fetchList} />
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

export default WhatsAppConfirmationSettingTable;
