import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton, Autocomplete, TextField } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';

import { DeleteCustomer } from 'src/features/sales/pages/customers/config/CustomerApi';

import { ExportFile } from 'src/services/shared/SharedApi';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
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

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import moment from 'moment';
import { BranchWarehouse, GetBranchWarehouse, GetMaterialRequests } from './config/MaterialRequestApi';
import {
  handleMaterialRequestFilter,
  handleResetAllMtReq,
  resetMaterialRequestFilters,
  resetMaterialRequestRow,
} from './config/MaterialRequestSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleMtReqStatus } from './components/AddUpdateMaterialRequest';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';
import MuiChip from 'src/components/form/MuiChip';

export const ViewStatus = ({status}) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Pending') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? (
        <MuiChip color={color} bgColor={bgColor} label={status} />
      ) : (
        ''
      )}
    </>
  );
};

const MaterialRequest = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      set_target_warehouse: '',
      transaction_date: '',
      required_by: '',
      draft_number: '',
      status: '',
    },
  });

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  // console.log(customersList);

  const [open, setOpen] = useState(false);

  const [page, setPage1] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [warehouseList, setWarehouseList] = useState([]);
  const { materialRequestList, materialRequestFilters } = useSelector((s) => s.MaterialRequestSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const body = {
    start_point: page,
    limit: rowsPerPage,
  };  

  const fetchList = () => {
    const obj = {
      ...body,
      user_id: materialRequestFilters?.user_id || '', // custom date picker
      transaction_date: materialRequestFilters?.transaction_date || '', // custom date picker
      required_by: materialRequestFilters?.required_by || '',
      business_unit_id: materialRequestFilters?.business_unit_id?.id || '', // dropdown loggedin
      target_warehouse_id: materialRequestFilters?.target_warehouse_id?.id || '', // dropdown
      status: materialRequestFilters?.status || '',
      code: materialRequestFilters?.code || '', // input number
      draft_number: materialRequestFilters?.draft_number || '', // input number
    };
    dispatch(GetMaterialRequests(obj))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
        }
      });
  };

  const handleMtRqFilter = (args) => {
    dispatch(handleMaterialRequestFilter(args));
  };

  useEffect(() => {
    setLoading(true);
    fetchList();
  }, [page]);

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
    body.business_unit_id = data?.business_unit_id?.id || '';
    body.required_by = data?.required_by ? moment(data.required_by).format('DD-MM-YYYY') : '';
    body.draft_number = data.draft_number || '';
    body.target_warehouse_id = data.set_target_warehouse?.id || '';
    body.status = data?.status || '';
    body.transaction_date = data?.transaction_date ? moment(data.transaction_date).format('DD-MM-YYYY') : '';
    fetchList();
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      selector: (row) => row?.code || '-',
      cell: (row) => (
        <Box
          onClick={() => {
            navigate(
              row.status === 'Draft'
                ? `/buying/material-request/${row?.id}`
                : `/buying/material-request-view/${row?.id}`
            );
          }}
          className="styledLink"
        >
          {`${row.status === 'Draft' ? 'DRFT' : 'MR'} - ${row[row.status === 'Draft' ? 'draft_number' : 'code'] ?? '-'}`}
        </Box>
      ),
    },
    {
      name: t('Purpose'),
      sortable: false,
      selector: (row) => row?.purpose || '-',
      cell: (row) => <CustomTableCell value={row?.purpose || '-'} />,
    },
    {
      name: t('Required Date'),
      sortable: false,
      selector: (row) => (row?.required_by ? moment(row?.required_by).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('User'),
      sortable: false,
      selector: (row) => row?.user_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.user_information?.name || '-'} />,
    },

    {
      name: t('Target Warehouse'),
      sortable: false,
      selector: (row) => row?.target_warehouse_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.target_warehouse_information?.name || '-'} />,
    },
    {
      name: t('Scan Barcode'),
      sortable: false,
      selector: (row) => row?.scan_barcode || '-',
      cell: (row) => <CustomTableCell value={row?.scan_barcode || '-'} />,
    },
    {
      name: t('status'),
      sortable: false,
      width: '7.25rem',
      selector: (row) => <ViewStatus status={row?.status} />,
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
    // fetchList();
    const obj = {
      start_point: page - 1,
      limit: rowsPerPage,
      user_id: materialRequestFilters?.user_id || '', // custom date picker
      transaction_date: materialRequestFilters?.transaction_date || '', // custom date picker
      required_by: materialRequestFilters?.required_by || '',
      business_unit_id: materialRequestFilters?.business_unit_id?.id || '', // dropdown loggedin
      target_warehouse_id: materialRequestFilters?.target_warehouse_id?.id || '', // dropdown
      status: materialRequestFilters?.status || '',
      code: materialRequestFilters?.code || '', // input number
      draft_number: materialRequestFilters?.draft_number || '', // input number
    };
    dispatch(GetMaterialRequests(obj))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
        }
      });
  }, [materialRequestFilters]);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage(newPerPage);
    fetchList();
  }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handleDownload = async () => {
    const obj = {
      start_point: 0,
      limit: 10000000,
      user_id: materialRequestFilters?.user_id || '', // custom date picker
      transaction_date: materialRequestFilters?.transaction_date || '', // custom date picker
      required_by: materialRequestFilters?.required_by || '',
      business_unit_id: materialRequestFilters?.business_unit_id?.id || '', // dropdown loggedin
      target_warehouse_id: materialRequestFilters?.target_warehouse_id?.id || '', // dropdown
      status: materialRequestFilters?.status || '',
      code: materialRequestFilters?.code || '', // input number
      draft_number: materialRequestFilters?.draft_number || '', // input number
    };
    dispatch(GetMaterialRequests(obj))
      .unwrap()
      .then(async ({ data }) => {
        if (!data.success) {
          return;
        }
        // Flatten the array
        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, item) => {
            // Add speciality to the result array
            result.push([
              'MR - ' + item.status === 'Approved' ? item.code : item.draft_number,
              item.purpose,
              item.required_by ? moment(item.required_by).format('DD-MM-YYYY') : '',
              item.user_information?.name || '',
              item.target_warehouse_information?.name || '',
              item.scan_barcode || '',
              item.status || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['Code', 'Purpose', 'Required Date', 'User', 'Target Warehouse', 'Scan Barcode', 'Status'],
            ...(flattenedArray || []),
          ],
          'MaterialRequest'
        );
      });
  };

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'} />
        <HeadTitle>{t('material_request')}</HeadTitle>
        <Wrapper>
          <TitleWrapper>
            <Wrapper></Wrapper>
          </TitleWrapper>

          <IconButton
            sx={{
              backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
              color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShowFilter((o) => !o)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton
            onClick={() => {
              dispatch(resetMaterialRequestFilters());
              setLoading(true);
              const obj2 = {
                ...body,
                user_id:  '',
                transaction_date:  '',
                required_by:  '',
                business_unit_id: '',
                target_warehouse_id:  '',
                status:  '',
                code:  '',
                draft_number: '',
              };
              dispatch(GetMaterialRequests(obj2))
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    setLoading(false);
                  }
                  else {
                    setLoading(false);
                  }
                });
            }}
          >
            <FilterAltOffIcon />
          </IconButton>
          <Button
            sx={{ textTransform: 'capitalize' }}
            variant="outlined"
            size="small"
            startIcon={<AddIcon />}
            onClick={() => {
              navigate('add');
              dispatch(resetMaterialRequestRow());
              dispatch(handleResetAllMtReq());
            }}
          >
            {t('new')}
          </Button>

          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>{t('import')}</MenuItem>
            <MenuItem onClick={() => handleDownload()}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      {/* <PermissionsGate access={customers?.view}> */}
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          marginTop
          marginBottom
          component="form"
          noValidate
          onSubmit={handleSubmit(handleFilter)}
        >
          {isShowFilter && (
            <>
              <Grid item xs={6} md={4}>
                <Autocomplete
                  options={logedinBusinessunitList || []}
                  size="small"
                  value={materialRequestFilters?.business_unit_id || ''}
                  getOptionLabel={(option) => option?.name || ''}
                  onChange={(_, value) => {
                    handleMtRqFilter({ check: 'business_unit_id', value });
                    handleMtRqFilter({ check: 'target_warehouse_id', value: '' });
                    if (!value) {
                      return;
                    }
                    dispatch(BranchWarehouse(value.id))
                      .unwrap()
                      .then(({ data }) => {
                        if (data.success) {
                          setWarehouseList(data.data);
                        }
                      });
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t('business_unit')}
                      placeholder={t('Choose')}
                      variant="outlined"
                      fullWidth
                      focused
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <Autocomplete
                  options={warehouseList || []}
                  size="small"
                  value={materialRequestFilters?.target_warehouse_id || ''}
                  disabled={!materialRequestFilters?.business_unit_id}
                  getOptionLabel={(option) => option?.name || ''}
                  onChange={(_, value) => handleMtRqFilter({ check: 'target_warehouse_id', value })}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t('target_warehouse')}
                      placeholder={t('Choose')}
                      variant="outlined"
                      fullWidth
                      focused
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <MuiTextField
                  name={'draft_number'}
                  label={t('draft_number') || ''}
                  inputValue={materialRequestFilters?.draft_number || ''}
                  changehandler={(val) => {
                    const value = val.replace(/[^0-9]/g, '');
                    handleMtRqFilter({ check: 'draft_number', value });
                  }}
                  placeholder={'123456'}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <MuiTextField
                  name={'code'}
                  label={t('code') || ''}
                  inputValue={materialRequestFilters?.code || ''}
                  placeholder={'123456'}
                  changehandler={(val) => {
                    const value = val.replace(/[^0-9]/g, '');
                    handleMtRqFilter({ check: 'code', value });
                  }}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <Autocomplete
                  options={list || []}
                  size="small"
                  value={materialRequestFilters?.status || ''}
                  getOptionLabel={(option) => option || ''}
                  onChange={(_, value) => handleMtRqFilter({ check: 'status', value })}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t('Status')}
                      placeholder={t('Choose')}
                      variant="outlined"
                      fullWidth
                      focused
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <CustomDatePicker
                  label={t('transaction_data')}
                  selected={materialRequestFilters?.transaction_date}
                  onChange={(value) => handleMtRqFilter({ check: 'transaction_date', value })}
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <CustomDatePicker
                  label={t('required_by')}
                  selected={materialRequestFilters?.required_by}
                  onChange={(value) => handleMtRqFilter({ check: 'required_by', value })}
                />
              </Grid>

              <Grid item xs={2}>
                <MuiSubmitBtn ml={0} text={t('filter')} />
              </Grid>
            </>
          )}

          <Grid item xs={12}>
            <DataTable
              // title={' '}
              columns={visibleColumns}
              data={materialRequestList?.data || []}
              pagination
              paginationServer
              paginationTotalRows={materialRequestList?.total_rows || 0}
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
          </Grid>
        </Grid>
      </Box>
      {/* </PermissionsGate> */}

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <ImportModal open={show1} close={() => setShow1(false)} name="customers" type="customer" />

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={["Code", "Purpose", "Request Date","Required Date","Status","Target Warehouse"]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default MaterialRequest;
const list = ['Draft','Pending','Partially Ordered','Ordered','Partially Received','Received','Cancelled','Stopped'];