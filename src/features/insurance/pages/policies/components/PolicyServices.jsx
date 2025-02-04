import React, { useEffect, useState } from 'react';
import { Box, Grid, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import NoData from '../../../../../components/ui/NoData';
import DeleteIcon from '@mui/icons-material/Delete';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import PolicyServicesModal from './utils/PolicyServicesModal';
import MuiTable from '../../../../../components/ui/MuiTable';
import { HandlePolicyServices } from '../config/PolicySlice';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import { PolicyAllServices } from '../config/PolicyApi';
import AddIcon from '@mui/icons-material/Add';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTable from 'react-data-table-component';
import MuiModal from 'src/components/ui/MuiModal';

const PolicyServices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { selectedPolicyServicesList, singlePolicy } = useSelector((state) => state.PolicySlice);

  const [page1, setPage1] = useState(0);
  const [actionId, setActionId] = useState('');
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    id: id || singlePolicy?.id,
    obj: {
      classification_id: {},
      sub_classification_id: {},
      search: '',
      start_point: page1,
      limit: rowsPerPage1,
      service_type_id: {},
    },
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        HandlePolicyServices({
          check: 'delete',
          actionId,
        })
      );

      setIsConfirm(false);
      setOpenDelete(false);
      setActionId('');
    }
  }, [isConfirm]);

  const tableColumns = [
    // {
    //   name: 'Code',
    //   hideShowValue: 'code',
    //   sortable: false,

    //   cell: (row) => 'SER - ' + row?.code || '-',
    //   width: 20,
    // },
    {
      name: 'Nphies Code',
      hideShowValue: 'nphies_code',
      sortable: false,

      cell: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Description',
      hideShowValue: 'description',
      sortable: false,

      cell: (row) => row[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
    },
    {
      name: 'Classification',
      hideShowValue: 'classification',
      sortable: false,

      cell: (row) => (row?.classification_information && row?.classification_information?.name) || '-',
    },
    {
      name: 'sub Classification',
      hideShowValue: 'sub_classification',
      sortable: false,

      cell: (row) => (row?.sub_classification_information && row?.sub_classification_information?.name) || '-',
    },
    {
      name: 'Price',
      hideShowValue: 'price',
      sortable: false,
      // omit: !isShowColumn('price'),
      cell: (row) => (row?.price && row?.price?.toString()?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    {
      name: 'Max Discount',
      hideShowValue: 'max_discount',
      sortable: false,

      cell: (row) => row?.max_discount || '0',
    },
    {
      name: 'Max Discount Amount',
      hideShowValue: 'max_discount_amount',
      sortable: false,

      cell: (row) => row?.max_discount_amount || '0',
    },
    {
      name: 'Net amount',
      hideShowValue: 'net_amount',
      sortable: false,

      cell: (row) =>
        (row?.net_amount && row?.net_amount?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')) || '-',
    },
    // {
    //   name: 'Service Type',
    //   hideShowValue: 'service_type',
    //   sortable: false,

    //   cell: (row) => row?.service_type || '-',
    // },
    {
      name: 'Service Duration',
      hideShowValue: 'service_duration',
      sortable: false,

      cell: (row) => row?.service_duration || '-',
    },
    {
      name: 'Action',
      cell: (row) => (
        <>
          <IconButton
            onClick={() => {
              setOpenDelete(true);
              setActionId(row?.id);
            }}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <PolicyServicesModal title="Select Services" open={open} close={() => setOpen(false)} />
      </TitleWrapper>
      {/* <Grid
        container
        spacing={2}
        marginBottom
      >
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("search")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("corporate_type")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn type="button" text={t("filter")} />
        </Grid>
      </Grid> */}

      <DataTable
        title={''}
        columns={tableColumns}
        data={selectedPolicyServicesList || []}
        pagination
        paginationComponent={CustomTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />

      <Box pt={1}>
        <MuiSubmitBtn
          variant="outlined"
          textSize="1rem"
          marginLeft="0px"
          width="7rem"
          type="button"
          startIcon={<AddIcon />}
          text={t('Item')}
          onClick={() => {
            if (id || singlePolicy?.id) {
              dispatch(PolicyAllServices(body));
            }
            setOpen(true);
          }}
        />
      </Box>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default PolicyServices;

const Titles = [
  'service_code',
  'other_code',
  'service_description',
  'service_type',
  'classification',
  'price',
  'discount_amount',
  'discoun%',
  'approval',
  'action',
];
