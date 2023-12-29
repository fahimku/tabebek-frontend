import React from 'react';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import MuiSideModal from '../../../../../../components/ui/MuiSideModal';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handlePackageSingleServices } from '../../config/PackagesSlice';

const ServicesInPackageSideModal = ({ tableData, open, close }) => {
  const dispatch = useDispatch();

  const handleAdd = (row) => {
    dispatch(
      handlePackageSingleServices({
        check: 'add',
        item: row,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      selector: (row) => row?.code,
    },
    {
      name: 'Desc.',
      sortable: false,
      fixed: true,
      selector: (row) => row?.english_description,
    },
    {
      name: 'price',
      sortable: false,
      fixed: true,
      selector: (row) => row?.price,
    },
    {
      name: 'Net Amount',
      sortable: false,
      fixed: true,
      selector: (row) => row?.net_amount || '-',
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={3}>
        <MuiTextField name="search" label={t('search')} />
      </Grid>
    </Grid>
  );

  return (
    <MuiSideModal title="Services" open={open} close={close}>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        //  defaultSortFieldId={1}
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
    </MuiSideModal>
  );
};

export default ServicesInPackageSideModal;
