import React, { useState } from 'react';
import { Box, Grid, IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import NoData from '../../../../../components/ui/NoData';
import DeleteIcon from '@mui/icons-material/Delete';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import MuiTable from '../../../../../components/ui/MuiTable';
import { HandlePolicyPaclages } from '../config/PolicySlice';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import PolicyPackagesModal from './utils/PolicyPackagesModal';
import AddIcon from '@mui/icons-material/Add';

import { GetInsurancePackages, PolicyAllPackages } from '../config/PolicyApi';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import i18n from 'src/i18n/i18n';

const PolicyPackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { selectedPolicyPackagesList, singlePolicy } = useSelector((state) => state.PolicySlice);

  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      maxWidth: '10%',
      selector: (row) => 'PKG - ' + row?.code,
    },
    {
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      grow: 2,
      maxWidth: '10%',
      selector: (row) => row?.nphies_code,
    },

    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 2,
      selector: (row) => row?.english_description || '-',
      cell: (row) => (
        <CustomTableCell value={i18n.dir() === 'rtl' ? row?.english_description : row?.english_description} />
      ),
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.classification_information?.name} />,
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.discount || 0,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.discount_amount || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      maxWidth: '10%',
      selector: (row) => row?.net_amount || 0,
    },

    {
      name: 'Action',
      cell: (row) => (
        <IconButton>
          <DeleteIcon
            onClick={() => {
              dispatch(
                HandlePolicyPaclages({
                  check: 'delete',
                  actionId: row?.id,
                })
              );
            }}
          />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      {open && <PolicyPackagesModal title="Select Packages" open={open} close={() => setOpen(false)} />}

      {/* <Grid
        container
        spacing={2}
        marginTop
        marginBottom
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => console.log(data))}
      >
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t('search')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t('corporate_type')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn text={t('filter')} />
        </Grid>
      </Grid> */}

      <Box>
        <DataTable
          title={<></>}
          columns={tableColums}
          data={selectedPolicyPackagesList || []}
          pagination
          paginationComponent={DataTablePagination}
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
      </Box>
      <Box mt={1}>
        <MuiSubmitBtn
          text="Item"
          variant="outlined"
          type="button"
          marginLeft={'0rem'}
          width="7rem"
          height="2.3rem"
          startIcon={<AddIcon />}
          onClick={() => {
            if (id || singlePolicy?.data?.id) {
              dispatch(GetInsurancePackages(singlePolicy?.data?.insurance_company_id));
            }
            setOpen(true);
          }}
        />
      </Box>
    </>
  );
};

export default PolicyPackages;
