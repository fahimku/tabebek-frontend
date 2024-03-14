import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import DropDown from '../../../../components/ui/DropDown';
import {
  HeadTitle,
  HtmlTooltip,
  MoreIcon,
  TitleWrapper,
  Wrapper,
  boxWrapper,
} from '../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DeleteSingleVendor, GetVendors } from './config/VendorApi';
import AddIcon from '@mui/icons-material/Add';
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
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';

const Menu1 = () => {
  const [menu1, setMenu1] = useState(null);
  return (
    <>
      <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
        <MoreIcon />
      </IconButton>
      {menu1 && (
        <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
          <MenuItem
          // snClick={() => dispatch(ExportFile("Supplier"))}
          >
            export
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const AccountsReceivableMain = () => {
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
      business_unit: '',
      date: '',
      cost_center: '',
      party: '',
      party_type: '',
      receivable_account: '',
      filter_date: '',
      sales_person: '',
      sales_partner: '',
      territory: '',
      ageing_range_1: '',
      ageing_range_2: '',
      ageing_range_3: '',
      ageing_range_4: '',
      customer_group: '',
      payment_terms_template: '',
    },
  });

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteSingleVendor(deleteID))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            setOpenDelete(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  const fetchList = () => {
    setLoading(true);
    dispatch(GetVendors(body))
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

  const handleNewBlanketOrder = () => {
    navigate('add');
  };

  const handleSearch = (newValue) => {
    setSearch(newValue);
    body.search = newValue;
    fetchList();
  };

  const tableColumns = [
    {
      name: 'Posting Date',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.name || '-',
    },

    {
      name: 'Party Type',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Party',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Receivable Amount',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Customer Contact',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Cost Center',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Voucher Type',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Voucher No',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Due Date',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Invoice Amount',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Paid Amount',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Credit Note',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Outstanding Amount',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Age (Days)',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: '0-30',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: '31-60',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: '61-90',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: '91-120',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: '120-Above',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Customer LPO',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Territory',
      sortable: false,
      minWidth:'12.5rem',
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Customer Group',
      sortable: false,
      minWidth:'12.5rem',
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
    //     <></>
    //     // <Menu2
    //     //   navigate={navigate}
    //     //   id={row?.id}
    //     //   setDeleteID={setDeleteID}
    //     //   setOpenDelete={setOpenDelete}
    //     //   fetchList={fetchList}
    //     // />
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
        <HeadTitle>{t('Accounts Receivable')}</HeadTitle>
        <Wrapper>
          <Menu1 />
        </Wrapper>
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
                    backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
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
                  name="date"
                  // label={t('')}
                  inputFormat="dd-MM-yyyy"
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
                  name="party_type"
                  label={t('Party Type')}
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
                  name="receivable_account"
                  label={t('Receivable Account')}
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
                  name="filter_date"
                  label={t('')}
                  list={['Posting Date', 'Due Date']}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="ageing_range_1"
                  label={t('Ageing Range 1')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="ageing_range_2"
                  label={t('Ageing Range 2')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="ageing_range_3"
                  label={t('Ageing Range 3')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="ageing_range_4"
                  label={t('Ageing Range 4')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="customer_group"
                  label={t('Customer Group')}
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
                  name="payment_terms_template"
                  label={t('Payment Terms Template')}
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
                  name="sales_partner"
                  label={t('Sales Partner')}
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
                  name="sales_person"
                  label={t('Sales Person')}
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
                  name="territory"
                  label={t('Territory')}
                  list={[]}
                  getOptionLabel={(option) => option || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>

              {/* <Grid item xs={12} md={4}>
                <MuiTextField
                  name="search"
                  label={t('Search')}
                  placeholder="Search here"
                  inputValue={search}
                  changehandler={(newValue) => handleSearch(newValue)}
                />
              </Grid> */}
              {/* <Grid item xs={12} md={2}>
                <MuiSubmitBtn text={t('filters')} />
              </Grid> */}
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

export default AccountsReceivableMain;
