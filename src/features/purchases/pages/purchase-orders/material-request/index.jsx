import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from 'src/components/ui/MuiModal';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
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
import { GetAllMaterialRequest, GetBranchWarehouse } from './config/MaterialRequestApi';
import { resetRow } from './config/MaterialRequestSlice';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

const MaterialRequest = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: "",
      set_target_warehouse: "",
      transaction_date:"",
      required_by: "",
      draft_number: "",
      status:""
    }
  });
  const {
      reportBUList,
    } = useSelector((state) => state.ReportsSlice);
    const { userData } = useSelector((state) => state.AuthSlice);
  const { materialRequstList, branchWarehouseList } = useSelector((state) => state.MaterialRequestSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  // console.log(customersList);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [omittedColumns, setOmittedColumns] = useState([]);

  

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    code: '',
    status: '',
    target_warehouse_id:"",
    business_unit_id: "",
    required_by: "",
    transaction_date: "",
    draft_number: "",
    code:""
  };

  const fetchList = () => {
    dispatch(GetAllMaterialRequest(body))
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
    body.business_unit_id = data?.business_unit_id?.id || "";
    body.required_by =data?.required_by  ?  moment(data.required_by).format('DD-MM-YYYY') : "";
    body.draft_number = data.draft_number || "";
    body.target_warehouse_id = data.set_target_warehouse?.id || "";
    body.status = data?.status || "";
    body.transaction_date = data?.transaction_date  ?  moment(data.transaction_date).format("DD-MM-YYYY") : ""
    fetchList();
  };

  const handleEdit = (row) => {
    navigate(`/buying/material-request/${row?.id}`);
  }

  const tableColums = [
    {
      name: "#",
      sortable: false,
      selector: (row, index) => `MR - ${index + 1}` || "-",
      cell: (row, index) => (
        <Box className="styledLink" onClick={() => handleEdit(row)}>
          {`MR - ${index + 1}` || '-'}
        </Box>
      ),
  },
    {
      name: t('date'),
      sortable: false,
      selector: (row) => row?.transaction_date || '-',
    },
    {
      name: t('Bussiness Unit'),
      sortable: false,
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: t('Purpose'),
      sortable: false,
      selector: (row) => row?.purpose || '-',
    },
    {
      name: t('Required Date'),
      sortable: false,
      selector: (row) => row?.required_by || '-',
    },
    {
      name: t('Target Warehouse'),
      sortable: false,
      selector: (row) => row?.target_warehouse_information?.name || '-',
    },
    {
      name: t('Scan Barcode'),
      sortable: false,
      selector: (row) => row?.scan_barcode || '-',
    },
    {
      name: t("Draft Number"),
      sortable: false,
      selector:row => row?.draft_number || "-",
    },
    {
      name: t('status'),
      sortable: false,
      selector: (row) => row?.status || '-',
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
  
  const filters = (
    <>
      <Grid item xs={12} md={3} >
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          changehandler={(newValue) => {
            setValue("business_unit_id", newValue);
          }}
          onOpen={() => {
            dispatch(GetReportBUApi(userData?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              var buId = data?.length > 0 ? data[0]?.id : '';
              setValue('business_unit_id', buId && data[0]);
              dispatch(GetBranchWarehouse(watch("business_unit_id")?.id))
            })
          }}
          control={control}
          rules={{
            required: false,
          }}
          placeholder={t('choose')}
        />
      </Grid>
      <Grid item xs={12} md={3} >
        <MuiAutoComplete
          name={"set_target_warehouse"}
          label={t('Set Target Warehouse')}
          list={branchWarehouseList}
          getOptionLabel={(option) => option?.name || ''}
          isRequired={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <CustomDatePicker
          name="transaction_date"
          label={t('Transaction Date')}
          selected={watch("transaction_date")}
          onChange={newValue => setValue("transaction_date", newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <CustomDatePicker
          name="required_by"
          label={t('Required By')}
          selected={watch("required_by")}
          onChange={newValue => setValue("required_by", newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          list={["Approved", "Draft"]}
          name="status"
          label={t("Status")}
          getOptionLabel={option => option}
          isRequired={false}
          control={control}
          rules={{
            required:false
          }}
          placeholder={"choose...."}
        />
      </Grid>
      <Grid item xs={12} md={3} >
        <MuiTextField
          name="draft_number"
          label="Draft Number"
          control={control}
          rules={{
            required: false
          }}
        />
      </Grid>

      <Grid item xs={12} md={3} >
        <Button variant='outlined' type="submit">
          Filter
        </Button>
      </Grid>
    </>
  )

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'} />
        <Wrapper>
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => {
                navigate('add');
                dispatch(resetRow())
              }}
            >
              {t('new')}
            </Button>
          )}
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>{t('import')}</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('customer'))}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      {/* <PermissionsGate access={customers?.view}> */}
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginBottom component="form" noValidate onSubmit={handleSubmit((data => handleFilter(data)))}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('material_request')}</HeadTitle>

              <Wrapper>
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
                    if (watch('search') === '') {
                      return;
                    }
                    reset()
                    fetchList();
                  }}
                >
                  <FilterAltOffIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          {isShowFilter && filters}
          <Grid item xs={12}>
            <DataTable
              // title={' '}
              columns={visibleColumns}
              data={materialRequstList}
              pagination
              paginationServer
              paginationTotalRows={materialRequstList?.total_rows || 0}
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
        preDisabled={['Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default MaterialRequest;
