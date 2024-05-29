import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton, TextField, Autocomplete, Tooltip } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from '../../../../components/ui/MuiModal';
import {
  HeadTitle,
  HtmlTooltip,
  MoreIcon,
  TitleWrapper,
  Wrapper,
  boxWrapper,
} from '../../../../services/shared/sharedStyle';
import { DeleteCustomer, GetCustomers, SearchCustomerGroup } from './config/CustomerApi';
import { ExportFile } from '../../../../services/shared/SharedApi';
import DropDown from '../../../../components/ui/DropDown';
import ImportModal from '../../../../components/ui/ImportModal';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';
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
import QuickAddCustomerModel from './components/QuickAddCustomerModel';
import { handleCustomerFilters, resetFilters } from './config/CustomerSlice';
import GoBack from 'src/components/ui/GoBack';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiChip from 'src/components/form/MuiChip';

const CustomersMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { customersList, customerFilters } = useSelector((state) => state.CustomerSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  // console.log(customersList);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [openDlg, setOpenDlg] = useState(false);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  // const [serviceType, setServiceType] = useState("Active");
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    // search: '',
  };

  const fetchList = () => {
    const args = {
      ...body,
      search: customerFilters?.search || '',
      customer_code: Number(customerFilters?.customer_code) || '',
      status: customerFilters?.status || '', // pending from rizwan bhai
      customer_status: '', // empty for the time
      customer_type: customerFilters?.customer_type || '',
      customer_group_id: customerFilters?.customer_group_id?.id || '',
    };
    dispatch(GetCustomers(args))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
        }
      });
  };
  const handleFilter = (args) => {
    dispatch(handleCustomerFilters(args));
  };
  useEffect(() => {
    dispatch(SearchCustomerGroup())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setCustomerGroups(data?.data);
        }
      });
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

  // const handleFilter = (data) => {
  //   body.search = data.search || '';
  //   fetchList();
  // };

  const handleTableStatus = (status) => {
    var color = '';
    var bgColor = '';

    if (status === 'Active') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else {
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)';
    }

    return (
      <>
        {status ? <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? 'Completed' : status} /> : ''}
      </>
    );
  };

  const TableNameField = ({ row }) => {
    const handlePatientNavigate = () => {
      navigate(`update/${row?.id}`);
    };
    const name = (
      <Typography
        component="p"
        sx={{
          fontSize: '14px',
          fontWeight: '600',
          ':hover': {
            color: (t) => t.palette.primary.main,
            cursor: 'pointer',
          },
        }}
        onClick={() => handlePatientNavigate()}
      >
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {row?.name}
            </Typography>
          }
        >
          <span>{`${row?.name} `}</span>
        </HtmlTooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };

  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      selector: (row) => row?.name || '-',
      cell: (row, index) => <TableNameField row={row} />,
      minWidth: '12.5rem',
    },
    {
      name: 'Organization Name',
      sortable: false,
      selector: (row) => row?.organization_name || '-',
      cell: (row, index) => <CustomTableCell value={row?.organization_name} />,
      minWidth: '12.5rem',
    },
    {
      name: 'Customer Code',
      sortable: false,
      selector: (row) => row?.customer_code || '-',
    },
    {
      name: 'Email',
      sortable: false,
      minWidth: '12.5rem',
      selector: (row) => row?.primary_email_id || '-',
    },
    {
      name: 'Performa Balance',
      sortable: false,
      selector: (row) => row?.balance || '-',
    },
    {
      name: 'Invoice Balance',
      sortable: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'status',
      sortable: false,
      selector: (row) => row?.status || '-',
      cell: (row, index) => handleTableStatus(row?.status),
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => <TableAction fetchList={fetchList} index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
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

  return (
    <>
      <TitleWrapper>
        <GoBack to="/sales" />
        <HeadTitle>{t('customers')}</HeadTitle>
        <Wrapper>
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('/customers/create')}
            >
              {t('New')}
            </Button>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'end', ml: 1 }}>
            <IconButton
              sx={{
                backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
              }}
              onClick={() => setIsShowFilter((o) => !o)}
            >
              <FilterAltIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                dispatch(resetFilters());
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
          </Box>
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('customer'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      <PermissionsGate access={customers?.view}>
        <Box sx={boxWrapper}>
          {isShowFilter && (
            <Grid
              container
              spacing={2}
              marginTop={0}
              marginBottom={1}
              component="form"
              noValidate
              onSubmit={handleSubmit(fetchList)}
            >
              <Grid item xs={6} md={3}>
                <MuiTextField
                  name="search"
                  label={t('Search')}
                  inputValue={customerFilters.search}
                  changehandler={(value) => {
                    handleFilter({ check: 'search', value });
                  }}
                  placeholder="Code/Name/Org. Name/Email.."
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <MuiTextField
                  name="customer_code"
                  label={t('Customer Code')}
                  inputValue={customerFilters.customer_code}
                  changehandler={(value) => {
                    handleFilter({ check: 'customer_code', value });
                  }}
                  placeholder="Search code..."
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <Autocomplete
                  options={['Active', 'Inactive']}
                  getOptionLabel={(option) => option || ''}
                  fullWidth
                  value={customerFilters?.status || ''}
                  size="small"
                  onChange={(_, value) => {
                    handleFilter({ check: 'status', value });
                  }}
                  renderInput={(params) => <TextField {...params} label="Select Status" variant="outlined" focused />}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <Autocomplete
                  getOptionLabel={(option) => option || ''}
                  value={customerFilters?.customer_type || ''}
                  options={['TPA', 'Credit', 'Insurance', 'Company', 'Individual', 'Proprietorship', 'Partnership']}
                  fullWidth
                  size="small"
                  onChange={(_, value) => {
                    handleFilter({ check: 'customer_type', value });
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="Select Customer Type" variant="outlined" focused />
                  )}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <Autocomplete
                  getOptionLabel={(option) => option.name || ''}
                  options={customerGroups || []}
                  fullWidth
                  size="small"
                  value={customerFilters?.customer_group_id || ''}
                  onChange={(_, value) => {
                    handleFilter({ check: 'customer_group_id', value });
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="Select Customer Group" variant="outlined" focused />
                  )}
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
        </Box>
      </PermissionsGate>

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
      />
      {openDlg && <QuickAddCustomerModel setOpen={setOpenDlg} open={openDlg} />}
    </>
  );
};

export default CustomersMain;
