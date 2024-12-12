import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { HeadTitle, HtmlTooltip, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiModal from 'src/components/ui/MuiModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { GetgeneralLedger } from '../config/GeneralLedgerApi';

const GLTable = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { vendorsList } = useSelector((state) => state.VendorSlice);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [deleteID, setDeleteID] = useState('');

  const body = {
    start_point: page,
    limit: rowsPerPage,
    search: search,
  };

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: 77,
      start_point: 0,
      limit: 10,
      start_date: null,
      end_date: null,
      account_id: '',
      patient_id: '',
      voucher_type: '',
      voucher_id: '',
      against_voucher_type: '',
      voucher_againstid: '',
      party_type: '',
      party_id: '',
    },
  });

  const fetchList = () => {
    setLoading(true);
    dispatch(
      GetgeneralLedger({
        business_unit_id: 77,
        start_point: 0,
        limit: 10,
        start_date: '01-11-2024',
        end_date: '12-12-2024',
        account_id: '',
        patient_id: '',
        voucher_type: '',
        voucher_id: '',
        against_voucher_type: '',
        voucher_againstid: '',
        party_type: '',
        party_id: '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (cleanUp.current) {
      cleanUp.current = false;
      fetchList();
    }
  }, []);

  const tableColumns = [
    {
      name: 'Posting Date',
      sortable: false,
      selector: (row) => row?.name || '-',
    },

    {
      name: 'Account',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Debit ',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Credit',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Balance',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Voucher Type',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Voucher No',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Voucher No',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Against Account',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Party',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Party Type',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Project',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Cost Center',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Against Voucher',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Supplier Invoice No',
      sortable: false,
      selector: (row) => row?.status || '-',
    },

    // {
    //   name: (
    //     <>
    //       <IconButton
    //         onClick={() => {
    //           setOpen(!open);
    //         }}
    //       >
    //         <SettingsIcon />
    //       </IconButton>
    //     </>
    //   ),

    //   cell: (row, index) => (
    //     <Menu2
    //       navigate={navigate}
    //       id={row?.id}
    //       setDeleteID={setDeleteID}
    //       setOpenDelete={setOpenDelete}
    //       fetchList={fetchList}
    //     />
    //   ),
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage(newPerPage);
    fetchList();
  }, []);
  const handleFilter = () => {
    console.log('testing');
  };
  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('General Ledger')}</HeadTitle>
        <Wrapper></Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          marginBottom
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleFilter())}
        >
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'end', mb: '.8rem' }}>
              <HtmlTooltip
                title={
                  <Typography variant="caption" color="inherit">
                    {' '}
                    Filter{' '}
                  </Typography>
                }
              >
                <IconButton
                  sx={{
                    backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
                    color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
                  }}
                  onClick={() => setIsShowFilter((o) => !o)}
                >
                  <FilterAltIcon />
                </IconButton>
              </HtmlTooltip>
              <HtmlTooltip
                title={
                  <Typography color="inherit" variant="caption">
                    {' '}
                    Clear Filter{' '}
                  </Typography>
                }
              >
                <IconButton
                  onClick={() => {
                    if (watch('search') === '') {
                      return;
                    }
                    setValue('search', '');
                    fetchList();
                  }}
                >
                  <FilterAltOffIcon />
                </IconButton>
              </HtmlTooltip>
            </Box>
          </Grid>

          {isShowFilter && (
            <>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="business_unit"
                  label={t('Business Unit')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiDatePicker
                  name="from_date"
                  label={t('From Date')}
                  inputFormat="dd-MM-yyyy"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiDatePicker
                  name="to_date"
                  label={t('To Date')}
                  inputFormat="dd-MM-yyyy"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="account"
                  label={t('Account')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="payment_type"
                  label={t('Payment Type')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="party"
                  label={t('Party')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="project"
                  label={t('Project')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="cost_center"
                  label={t('Cost Center')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="group_by"
                  label={t('')}
                  list={['Group By Voucher', 'Group By Voucher (Consolidate)', 'Group By Account', 'Group By Party']}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="dimension"
                  label={t('Dimension')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="dimension_type"
                  label={t('Dimension Type')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </>
          )}
        </Grid>

        <DataTable
          // title={' '}
          columns={visibleColumns}
          data={vendorsList?.data}
          pagination
          paginationServer
          paginationTotalRows={vendorsList?.total_rows || 0}
          paginationComponent={CustomTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />

        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={['Name']}
          handleCheckboxChange={handleCheckboxChange}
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

export default GLTable;
