import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton, TextField, Autocomplete, Tooltip } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import {
  DeleteCustomer,
  GetCustomers,
  SearchCustomerGroup,
} from 'src/features/sales/pages/customers/config/CustomerApi';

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
import TableAction from './TableAction';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import QuickAddCustomerModel from 'src/features/sales/pages/customers/components/QuickAddCustomerModel';
import { handleCustomerFilters, resetFilters } from 'src/features/sales/pages/customers/config/CustomerSlice';
import GoBack from 'src/components/ui/GoBack';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiChip from 'src/components/form/MuiChip';
import AddUpdateLabTestModel from './AddUpdateLabTestModel';
import { handleLabTestFilters, handleResetLabTestFilters } from '../config/LaboratorySettingSliceSlice';
import { GetLabSettings, ViewLabSettings } from '../config/LaboratorySettingApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const LabTestMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { customersList } = useSelector((state) => state.CustomerSlice);
  const { labTestFilters, labTestList } = useSelector((state) => state.LaboratorySettingSliceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  console.log(labTestList,"labTestList");  

  const [open, setOpen] = useState(false);
  const [openAddUpdMdl, setOpenAddUpdMdl] = useState(false);
  const [updateData, setUpdateData] = useState(null);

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
  const [list, setList] = useState([]);
  const [displayData, setDisplayData] = useState([]);


  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    // search: '',
  };

  const fetchList = () => {
    const args = {
      section: "Lab Test",
    };
    dispatch(GetLabSettings(args))
    .unwrap()
    .then(({ data }) => {
      if (data.success) {
        setDisplayData(data?.data);
        setList(data?.data);
        setLoading(false);
      }
    });
    // const args = {
    //   ...body,
    //   search: labTestFilters?.search || '',
    //   customer_code: labTestFilters?.customer_code || '',
    //   status: labTestFilters?.status || '', // pending from rizwan bhai
    //   customer_status: '', // empty for the time
    //   customer_type: labTestFilters?.customer_type || '',
    //   customer_group_id: labTestFilters?.customer_group_id?.id || '',
    // };
    // dispatch(GetCustomers(args))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setLoading(false);
    //     }
    //   });
  };
  // const handleFilter = (args) => {
  //   dispatch(handleLabTestFilters(args));    
  // };
  const handleFilter = useCallback(
    (data) => {
      console.log('data', data);
      console.log('list', list);
      const newArr = list?.filter((item) => {
        // Check if the status matches
        const isStatus = (data?.status === 'Active' ? true : false) === item.status;

        // Check if the name matches the search query
        const isSearchDesc =
          !data?.search || item['title'].toString().toLowerCase().includes(data.search.toString().toLowerCase());

        return !data?.status ? isSearchDesc : isSearchDesc && isStatus;
      });

      setDisplayData(newArr);
    },
    [list]
  );

  console.log(displayData,"displayData");
  
  // useEffect(() => {
  //   dispatch(SearchCustomerGroup())
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         setCustomerGroups(data?.data);
  //       }
  //     });
  //   setLoading(true);
  //   fetchList();
  // }, [page1, rowsPerPage1]);

  useEffect(() => {
    setLoading(true);
    fetchList();
  }, []);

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
    const handleModelUpdate = () => {
      setOpenAddUpdMdl(true);
      dispatch(ViewLabSettings(row?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUpdateData(data.data);
        }
      });
    };
    const code = (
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
        onClick={() => handleModelUpdate()}
      >
        <Tooltip placement="left" title={`${row?.code}`}>
          <span>{`${row?.code} `}</span>
        </Tooltip>
      </Typography>
    );
    return <CustomTableCell value={code} />;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '-',
      cell: (row, index) => <TableNameField row={row} />,
      minWidth: '12.5rem',
    },
    {
      name: 'Name',
      sortable: false,
      selector: (row) => row?.title || '-',
      cell: (row, index) => row?.title || '-',
      minWidth: '12.5rem',
    },
    {
      name: 'Other Name',
      sortable: false,
      selector: (row) => row?.sub_title || '-',
      cell: (row, index) => row?.sub_title || '-',
      minWidth: '12.5rem',
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => row?.status || '-',
      cell: (row, index) => row?.status ? "Active" : "In-Active" || '-',
      minWidth: '12.5rem',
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
      cell: (row, index) => (
        <TableAction fetchList={fetchList} index={index} row={row} setOpen={setOpenAddUpdMdl} setUpdateData={setUpdateData} />
      ),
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
        <GoBack to="/laboratory" />
        <HeadTitle>{t('Lab Test')}</HeadTitle>
        <Wrapper>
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
              sx={{
                mx: 0.5,
              }}
              onClick={() => {
                dispatch(handleResetLabTestFilters());
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
            {customers?.add && (
              <Button
                sx={{ textTransform: 'capitalize' }}
                variant="outlined"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => setOpenAddUpdMdl(true)}
              >
                {t('New')}
              </Button>
            )}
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
            // <Grid
            //   container
            //   spacing={2}
            //   marginTop={0}
            //   marginBottom={1}
            //   component="form"
            //   noValidate
            //   onSubmit={handleSubmit(handleFilter)}
            // >
            //   <Grid item xs={6} md={3}>
            //     <MuiTextField
            //       name="search"
            //       label={t('Search')}
            //       inputValue={labTestFilters.search}
            //       changehandler={(value) => {
            //         handleFilter({ check: 'search', value });
            //       }}
            //       placeholder="Search Here..."
            //     />
            //   </Grid>
            //   {/* <Grid item xs={6} md={3}>
            //     <MuiTextField
            //       name="customer_code"
            //       label={t('Customer Code')}
            //       inputValue={labTestFilters.customer_code}
            //       changehandler={(value) => {
            //         handleFilter({ check: 'customer_code', value });
            //       }}
            //       placeholder="Search code..."
            //     />
            //   </Grid>
            //   <Grid item xs={6} md={3}>
            //     <Autocomplete
            //       options={['Active', 'Inactive']}
            //       getOptionLabel={(option) => option || ''}
            //       fullWidth
            //       value={labTestFilters?.status || ''}
            //       size="small"
            //       onChange={(_, value) => {
            //         handleFilter({ check: 'status', value });
            //       }}
            //       renderInput={(params) => <TextField {...params} label="Select Status" variant="outlined" focused />}
            //     />
            //   </Grid>
            //   <Grid item xs={6} md={3}>
            //     <Autocomplete
            //       getOptionLabel={(option) => option || ''}
            //       value={labTestFilters?.customer_type || ''}
            //       options={['TPA', 'Credit', 'Insurance', 'Company', 'Individual', 'Proprietorship', 'Partnership']}
            //       fullWidth
            //       size="small"
            //       onChange={(_, value) => {
            //         handleFilter({ check: 'customer_type', value });
            //       }}
            //       renderInput={(params) => (
            //         <TextField {...params} label="Select Customer Type" variant="outlined" focused />
            //       )}
            //     />
            //   </Grid>
            //   <Grid item xs={6} md={3}>
            //     <Autocomplete
            //       getOptionLabel={(option) => option.name || ''}
            //       options={customerGroups || []}
            //       fullWidth
            //       size="small"
            //       value={labTestFilters?.customer_group_id || ''}
            //       onChange={(_, value) => {
            //         handleFilter({ check: 'customer_group_id', value });
            //       }}
            //       renderInput={(params) => (
            //         <TextField {...params} label="Select Customer Group" variant="outlined" focused />
            //       )}
            //     />
            //   </Grid> */}
            //   <Grid item xs={2}>
            //     <MuiSubmitBtn marginLeft={'0rem'} text={t('filter')} />
            //   </Grid>
            // </Grid>
            <Grid container spacing={2} marginBottom={1} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
            <Grid item xs={12} md={3}>
              <MuiTextField
                name="search"
                placeholder="Search"
                label={t('Search')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiAutoComplete
                name="status"
                label={t('Status')}
                control={control}
                list={['Active', 'Inactive']}
                getOptionLabel={(option) => option || ''}
                changehandler={(data) => {
                  setValue('status', data);
                }}
              />
            </Grid>

            <Grid item xs={12} md={2} textAlign="left">
              <MuiSubmitBtn variant="outlined" marginLeft="0" text={t('filter')} />
            </Grid>
          </Grid>
          )}

          <DataTable
            // title={' '}
            columns={visibleColumns}
            data={displayData}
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
        preDisabled={['Code', 'Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
      {openDlg && <QuickAddCustomerModel setOpen={setOpenDlg} open={openDlg} />}
      {openAddUpdMdl && (
        <AddUpdateLabTestModel
          {...{ open: openAddUpdMdl, setOpen: setOpenAddUpdMdl, updateData, setUpdateData, fetchList }}
        />
      )}
    </>
  );
};

export default LabTestMain;
