import React from 'react';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import MuiSideModal from '../../../../../components/ui/MuiSideModal';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { customStyles, LinearIndeterminate } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleServiceSingleInvestigation } from '../config/ServiceSlice';
import { fNumber } from 'src/utils/formatNumber';

const InvestigationInServiceSideModal = ({ tableData, open, close, fetchList, loading }) => {
  const dispatch = useDispatch();

  const handleAdd = (row) => {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'add',
        item: row,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => `INVG - ${row?.code}` || '',
    },
    {
      name: 'Name',
      sortable: false,
      fixed: true,
      width: '25%',
      selector: (row) => row?.title,
    },
    {
      name: 'Price',
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => fNumber(row?.price),
    },
    {
      name: 'Unit Type',
      sortable: false,
      fixed: true,
      width: '15%',
      selector: (row) => row?.unit_type_information?.title || '-',
    },   
    {
      name: 'Lab Test',
      sortable: false,
      fixed: true,
      width: '15%',
      selector: (row) => row?.lab_test_information?.title || '-',
    },  
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleAdd(row)}>
          <AddBoxIcon />
        </IconButton>
      ),
      width: '20%',
      allowOverflow: true,
      button: true,
    },
  ];

  const handleSearch = (newValue) => {
    fetchList(newValue);
  };

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12}>
        <MuiTextField 
        name="search" 
        label={t('Search')} 
        placeholder="Search"
        changehandler={(newValue) => handleSearch(newValue)}
        />
      </Grid>
    </Grid>
  );

  return (
    <MuiSideModal title="Investigation" open={open} close={close}>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressComponent={<LinearIndeterminate />}
        progressPending={loading}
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

export default InvestigationInServiceSideModal;
