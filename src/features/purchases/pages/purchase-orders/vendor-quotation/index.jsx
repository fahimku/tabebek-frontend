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
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import VendorQoutationFilters from './components/VendorQoutationFilters';
import { GetAllVendorQoutationsList } from './config/VendorQoutationApi';
import { handleVendorQoutationFilters } from './config/VendorQoutationSlice';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

const VendorQuotation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      valid_till: "",
      start_date: "",
      end_date: "",
      vendor_id: "",
      business_unit_id: "",
      status: "",
      draft_number: "",
    }
  });
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;

  const { filtersVendorQoutation, vendorQoutationList } = useSelector(state => state.VendorQoutationSlice)
  // console.log(customersList);

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [totalRows, setTotalRows] = useState(10);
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
    start_date: filtersVendorQoutation?.start_date ||"",
    end_date: filtersVendorQoutation?.end_date ||"",
    valid_till: filtersVendorQoutation?.valid_till||"",
    vendor_id: filtersVendorQoutation?.vendor_id?.id||"",
    draft_number: filtersVendorQoutation?.draft_number||"",
    business_unit_id: filtersVendorQoutation?.business_unit_id?.id||"",
    status:filtersVendorQoutation?.status ||""
  };

  const fetchList = (body) => {
    dispatch(GetAllVendorQoutationsList(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
          setTotalRows(data?.total_rows)
        }
      });
  };

  useEffect(() => {
    setLoading(true);
    body.start_point = page1;
    body.limit = rowsPerPage1;
    body.start_date = filtersVendorQoutation?.start_date || "",
      body.end_date = filtersVendorQoutation?.end_date || "",
      body.business_unit_id = filtersVendorQoutation?.business_unit_id?.id || "",
      body.status = filtersVendorQoutation?.status || "",
      body.draft_number = filtersVendorQoutation?.draft_number || "",
      body.valid_till = filtersVendorQoutation?.valid_till || "",
      body.vendor_id = filtersVendorQoutation?.vendor_id?.id ||""
    fetchList(body);
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCustomer(actionId)).then(() => {
        fetchList(body);
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilters = () => {
    fetchList(body);
  };

  const tableColums = [
    {
      name: t('date'),
      sortable: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: t('purchase_request_no'),
      sortable: false,
      selector: (row) => row?.organization_name || '-',
    },
    {
      name: t('req_no'),
      sortable: false,
      selector: (row) => row?.customer_code || '-',
    },
    {
      name: t('required_date'),
      sortable: false,
      selector: (row) => row?.primary_email_id || '-',
    },
    {
      name: t('stock_type'),
      sortable: false,
      selector: (row) => row?.balance || '-',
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

  const handleRefresh = () => {
    setLoading(true);
    const body = {
      start_point: 0,
      limit: 10,
      start_date: "",
      end_date: "",
      valid_till: "",
      business_unit_id: "",
      status: '',
      draft_number: "",
      code: "",
      vendor_id: ""
    };
    dispatch(handleVendorQoutationFilters({
      check: "REPLACE_OBJ",
      value: body
    }));
    dispatch(GetAllVendorQoutationsList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          
        }
      })
  }

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'} />
        <HeadTitle>{t('vendor_quotation')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShowFilter} handleFilter={() => setIsShowFilter(!isShowFilter)} handleRefresh={handleRefresh}  />
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('add')}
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
        <Grid container marginTop component="form" spacing={2} noValidate onSubmit={handleSubmit(handleFilters)} > 
          {isShowFilter && <VendorQoutationFilters control={control} />}
        <DataTable
          // title={' '}
          columns={visibleColumns}
          data={vendorQoutationList?.data}
          pagination
          paginationServer
          paginationTotalRows={vendorQoutationList?.total_rows}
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

export default VendorQuotation;
