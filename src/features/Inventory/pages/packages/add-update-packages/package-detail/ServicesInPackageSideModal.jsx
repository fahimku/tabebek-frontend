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
import { fNumber } from 'src/utils/formatNumber';
import { labInvestigationServicesListBranch } from '../../../services/config/ServicesApi';

const ServicesInPackageSideModal = ({ tableData, open, close }) => {
  const dispatch = useDispatch();

  const handleAdd = (row) => {
    if(row.service_type === "Laboratory") {
      dispatch(labInvestigationServicesListBranch(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {                     
            const flattenedData = data?.data?.reduce((acc, labTest) => {
              const investigations = labTest.test_investigation.map(investigation => ({
                ...investigation,
                lab_test_title: labTest.title,
                lab_test_id: labTest.lab_test_id,
              }));
              return [...acc, ...investigations];
            }, []);            
            const newRow = {
              ...row,
              lab_investigation: flattenedData,
            };
            dispatch(
              handlePackageSingleServices({
                check: 'add',
                item: newRow,
              })
            );
          }
        });
    }
    else {
      dispatch(
        handlePackageSingleServices({
          check: 'add',
          item: row,
        })
      );
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => `SER - ${row?.code || ''}` || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      fixed: true,
      width: '40%',
      selector: (row) => row?.english_description,
    },
    {
      name: 'Service Type',
      sortable: false,
      fixed: true,
      width: '15%',
      selector: (row) => row?.service_type,
    },
    {
      name: 'Price',
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => fNumber(row?.price),
    },
    {
      name: 'Net Amt',
      sortable: false,
      fixed: true,
      width: '10%',
      selector: (row) => fNumber(row?.net_amount) || '-',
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

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12}>
        <MuiTextField name="search" label={t('Search')} />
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
