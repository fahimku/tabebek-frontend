import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, HtmlTooltip, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { DeleteCustomer, GetCustomers } from 'src/features/sales/pages/customers/config/CustomerApi';
import { ExportFile } from 'src/services/shared/SharedApi';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import AddIcon from '@mui/icons-material/Add';
import { Box } from '@mui/system';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import TableAction from './components/TableAction';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import GoBack from 'src/components/ui/GoBack';
import { handleSSOFilters } from './config/SalesOrderSlice';
import { GetSalesOrders } from './config/SalesOrderApi';
import SalesOrderHeader from './components/SalesOrderHeader';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

const SalesOrderMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isShow, setIsShow] = useState(true);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isClear, setIsClear] = useState(false);
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { customersList } = useSelector((state) => state.CustomerSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  // console.log(customersList);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [openDlg, setOpenDlg] = useState(false);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    search: '',
  };

  const fetchList = () => {
    dispatch(GetCustomers(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    setLoading(true);
    fetchList();
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCustomer(actionId)).then(() => {
        fetchList();
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    body.search = data.search || '';
    fetchList();
  };

  const tableColums = [
    {
      name: 'Customer Name',
      sortable: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => row?.organization_name || '-',
    },

    {
      name: 'Delivery Date',
      sortable: false,
      selector: (row) => row?.customer_code || '-',
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.customer_code || '-',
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
    //   cell: (row, index) => <TableAction fetchList={fetchList} index={index} selectedItem={row} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList();
  }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handleRefresh = () => {
    setIsShow(true);
    setIsClear(true);
    setLoading(true);
    const body = {
      start_point: 0,
      limit: 10,
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      order_number: '',
      status: '',
      appointment_number: '',
      business_unit_id: '',
      customer_id: '',
    };
    dispatch(
      handleSSOFilters({
        check: 'replaceObj',
        value: body,
      })
    );
    dispatch(GetSalesOrders(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };


  return (
    <>
      <SalesOrderHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} />
      {/* <TitleWrapper>
        <GoBack to={'/sales'} />
        <HeadTitle>{t('Sales Order')}</HeadTitle>
        <Wrapper>
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('add')}
            >
              {t('New')}
            </Button>
          )}
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> 
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('customer'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper> */}

      {/* <PermissionsGate access={customers?.view}> */}
      {/* <Box sx={boxWrapper}>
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
        {isShowFilter && (
          <Grid container spacing={2} marginBottom component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
            <Grid item xs={6}>
              <MuiTextField
                name="search"
                label={t('Search')}
                placeholder=""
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
          </Grid>
        )}

        <DataTable
          // title={' '}
          columns={visibleColumns}
          data={customersList?.data}
          pagination
          paginationServer
          paginationTotalRows={customersList?.total_rows}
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
      </Box> */}
      {/* </PermissionsGate>

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <ImportModal open={show1} close={() => setShow1(false)} name="customers" type="customer" />

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Name']}
        handleCheckboxChange={handleCheckboxChange}
      />*/}
    </>
  );
};

export default SalesOrderMain;
