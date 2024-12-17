import React from 'react';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import { handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice';

const ApptTreatmentFormsTable = ({ listData }) => {
  const dispatch = useDispatch();

  const handleDelete = (row) => {
    dispatch(
      handleTreatmentNote({
        check: 'DELETE',
        newValue: row,
      })
    );
  };

  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || ''} />,
      selector: (row) => row?.name || '',
    },
    {
      name: t('Version Code'),
      sortable: false,
      selector: (row) => row?.version_code || '',
    },
    {
      name: t('Template Code'),
      sortable: false,
      selector: (row) => row?.template_code || '',
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || '',
    },
    {
      name: t('action'),
      cell: (row) => (
        <IconButton onClick={() => handleDelete(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <DataTable
      title=""
      columns={tableColums}
      data={listData}
      pagination
      paginationComponent={DataTablePagination}
      customStyles={customStyles}
      noDataComponent={t('No Records Found')}
    />
  );
};

export default ApptTreatmentFormsTable;
