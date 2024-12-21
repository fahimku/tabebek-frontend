import React from 'react';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import MuiSideModal from '../../../../../components/ui/MuiSideModal';
import DataTable from 'react-data-table-component';

import AddBoxIcon from '@mui/icons-material/AddBox';
import { customStyles, LinearIndeterminate } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleServiceSingleInvestigation } from '../config/ServiceSlice';
import { fNumber } from 'src/utils/formatNumber';
import DataTablePagination from 'src/components/ui/DataTablePagination';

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
      name: t('code'),
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => `INVG - ${row?.code}` || '',
    },
    {
      name: t('name'),
      sortable: false,
      fixed: true,
      width: '25%',
      selector: (row) => row?.title,
    },
    {
      name: t('price'),
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => fNumber(row?.price),
    },
    {
      name: t('unit_type'),
      sortable: false,
      fixed: true,
      width: '15%',
      selector: (row) => row?.unit_type_information?.title || '-',
    },   
    {
      name: t('lab_test'),
      sortable: false,
      fixed: true,
      width: '15%',
      selector: (row) => row?.lab_test_information?.title || '-',
    },  
    {
      name: t('action'),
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
        label={t('search')} 
        placeholder={t('search')}
        changehandler={(newValue) => handleSearch(newValue)}
        />
      </Grid>
    </Grid>
  );

  return (
    <MuiSideModal title={t('investigation')} open={open} close={close}>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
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
