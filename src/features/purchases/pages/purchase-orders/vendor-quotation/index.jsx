import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useNavigation } from 'react-router-dom';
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
import { ClearItems, handleVendorQoutationFilters } from './config/VendorQoutationSlice';
import MuiChip from 'src/components/form/MuiChip';
import moment from 'moment';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

// export const handleVendorQoutationStatus = (status) => {
//   var color = '';
//   var bgColor = '';
//   if (status === 'Approved') {
//     color = 'rgb(17, 141, 87)';
//     bgColor = 'rgba(34, 197, 94, 0.16)';
//   } else {
//     color = 'rgb(99, 115, 129)';
//     bgColor = 'rgba(145, 158, 171, 0.16)';
//   }
//   return (
//       <>
//         {status ? (
//           <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('Approved') : t(status)} />
//         ) : (
//           ''
//         )}
//       </>
//     );
// }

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

const VendorQuotation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues:{
      business_unit_id: "",
      vendor_id: "",
      start_date: "",
      end_date: "",
      valid_till: "",
      draft_number: "",
      status:""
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
    start_date: filtersVendorQoutation?.start_date? moment(filtersVendorQoutation?.start_date).format("DD-MM-YYYY")  : "",
    end_date: filtersVendorQoutation?.end_date ?  moment(filtersVendorQoutation?.end_date).format("DD-MM-YYYY") : "",
    valid_till: filtersVendorQoutation?.valid_till ?  moment().format("DD-MM-YYYY") : "",
    vendor_id: filtersVendorQoutation?.vendor_id?.id || "",
    draft_number: filtersVendorQoutation?.draft_number || "",
    business_unit_id: filtersVendorQoutation?.business_unit_id?.id || "",
    status:filtersVendorQoutation?.status || ""
  };

  const fetchList = (body) => {
    dispatch(GetAllVendorQoutationsList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows)
        }
      });
  };
  


  useEffect(() => {
    setValue("vendor_id", filtersVendorQoutation?.vendor_id)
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
    dispatch(ClearItems())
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
      name:"Code",
      sortable: false,
      omit: false,
      selector: (row, index) => (
        <Box className="styledLink" onClick={() => navigate(row?.status !== "Draft" ? `/buying/vendor-quotations-view/${row?.id}` : `/buying/vendor-quotations/${row?.id}`)} >
          {`${row.status !== 'Draft' ? 'QUO' : 'DRFT'} - ${row[row.status === 'Approved' ? 'code' : 'draft_number'] ?? '-'}`}
        </Box>
      )
    },
    {
      name: t('date'),
      sortable: false,
      selector: (row) => moment(row?.date).format('DD-MM-YYYY') || '-',
    }, 
    {
      name: t('Valid Till'),
      sortable: false,
      selector: (row) => moment(row?.valid_till).format("DD-MM-YYYY") || '-',
    },
    {
      name: t('Vendor'),
      sortable: false,
      selector: (row) => row?.vendor_information?.name || '-',
    },
    {
      name: t('status'),
      sortable: false,
      selector: (row) => <ViewStatus status={row?.status} />,
      // selector: (row) => handleVendorQoutationStatus(row?.status) || '-',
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
      cell: (row, index) => <TableAction fetchList={fetchList} selectedItem={row} body={body} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList(body);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList(body);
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
    reset(); 
    dispatch(GetAllVendorQoutationsList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          
        }
      })
  }

  const handleExportExcel = async () => {
    const body = {
      start_point: page1,
      limit: totalRows,
      code: '',
      start_date: "",
      end_date: "",
      valid_till:  "",
      vendor_id:  "",
      draft_number:"",
      business_unit_id:  "",
      status:  ""
    }
    dispatch(GetAllVendorQoutationsList(body))
            .unwrap()
            .then(({ data }) => {
              const flattenedArray =
                data?.data &&
                data?.data?.length > 0 &&
                data?.data?.reduce((result, row, index) => {
      
                  const currentPage = 1;
                  const rowNumber = (currentPage - 1) * rowsPerPage1 + index + 1;
                  result.push([
                    rowNumber,
                    row?.create_date,
                    row?.valid_till,
                    row?.status,
                  ])
                  return result;
                }, [])
      
              handleDownloadXLSX(
                [
                  [
                    "Vendor Quotation No.",
                    "Create Date",
                    "Valid Till",
                    "Status",
                  ],
                  ...(flattenedArray || []),
                ],
                'Vendor Qoutation'
              );
            });
  }

  return (
    <>
      <TitleWrapper>
        <GoBack to={'/buying'}  />
        <HeadTitle>{t('vendor_quotation')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShowFilter} handleFilter={() => setIsShowFilter(!isShowFilter)} handleRefresh={handleRefresh}  />

            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('add')}
            >
              {t('new')}
            </Button>
          
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>{t('import')}</MenuItem>
            <MenuItem onClick={handleExportExcel}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      {/* <PermissionsGate access={customers?.view}> */}
      <Box sx={boxWrapper}>
        <Grid container marginTop component="form" spacing={2} noValidate onSubmit={handleSubmit(handleFilters)} > 
          {isShowFilter && <VendorQoutationFilters control={control} isShowFilters={isShowFilter} watch={watch} />}
          <Grid item xs={12}>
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
        preDisabled={['#', "Date","Valid Till", "Status","Code"]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default VendorQuotation;
