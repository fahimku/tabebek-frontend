import React, { useCallback } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Grid } from '@mui/material';
import DataTable from 'react-data-table-component';
import ChildTable from './ChildTable';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleSelectedRolePackages } from 'src/features/business-unit/Users/config/UsersSlice';
import { useDispatch } from 'react-redux';

const SelectedPackagesTable = ({ tableData }) => {
  const dispatch = useDispatch();

  const handleDelete = useCallback((id) => {
    dispatch(
      handleSelectedRolePackages({
        check: 'delete',
        id,
      })
    );
  }, []);

  const tableColums = [
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      selector: (row) => (row?.package_code ? row?.package_code : row?.package_information?.package_code || '-'),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.package_description_english
          ? row?.package_description_english
          : row?.package_information?.package_description_english || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleDelete(row?.id)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <ChildTable selectedItem={data} />, []);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <DataTable
            columns={tableColums}
            data={tableData}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            customStyles={customStyles}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SelectedPackagesTable;
