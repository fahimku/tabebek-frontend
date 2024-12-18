import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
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
import MuiTextField from '../../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import NoData from '../../../../components/ui/NoData';
import MuiTable from '../../../../components/ui/MuiTable';
import { DeleteSingleVendor, GetVendors } from './config/VendorApi';
import MuiPagination from 'src/components/form/MuiPagination';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { handleVendorList } from './config/VendorSlice';
import AddIcon from '@mui/icons-material/Add';
import GoBack from 'src/components/ui/GoBack';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiModal from 'src/components/ui/MuiModal';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import TableAction from './components/TableAction';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

// for the time comment
// import QuickAddVendorModel from './components/QuickAddVendorModel';

const VendorsMain = () => {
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
  const [openQuickDlg, setOpenQuickDlg] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [deleteID, setDeleteID] = useState('');

  const body = {
    start_point: page,
    limit: rowsPerPage,
    search: search,
  };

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
        setLoading(false);
      });
  };
  useEffect(() => {
    if (cleanUp.current) {
      cleanUp.current = false;
      fetchList();
    }
  }, []);

  const handleNewVendor = () => {
    // setOpenQuickDlg(true);
    navigate('/vendors/add-vendor');
  };

  const handleSearch = (newValue) => {
    setSearch(newValue);
  };

  const handleFilter = () => {
    body.search = search;
    fetchList();
  };

  const tableColumns = [
    {
      name: t('name'),
      sortable: false,
      selector: (row) => row?.name || '-',
      width: 250,

      cell: (row) => (
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {row?.name}
            </Typography>
          }
        >
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`update-vendor/${row?.id}`);
            }}
          >
            {row?.name}
          </Box>
        </HtmlTooltip>
      ),
    },
    {
      name: t('other_name'),
      sortable: false,
      selector: (row) => row?.other_name || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.other_name || ''} />,
    },
    {
      name: t('email_address'),
      sortable: false,
      selector: (row) => row?.email || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.email || ''} />,
    },
    {
      name: t('other_email'),
      sortable: false,
      selector: (row) => row?.other_email || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.other_email || ''} />,
    },
    {
      name: t('mobile_number'),
      sortable: false,
      selector: (row) => row?.mobile || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.mobile || ''} />,
    },
    {
      name: t('phone_number'),
      sortable: false,
      selector: (row) => row?.mobile || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.phone || ''} />,
    },
    {
      name: t('vendor_group'),
      sortable: false,
      selector: (row) => row?.vendor_group_information?.name || '-',
      width: 250,
      cell: (row) => <CustomTableCell value={row?.vendor_group_information?.name || ''} />,
    },

    {
      name: t('performa_balance'),
      sortable: false,
      selector: (row) => row?.balance || '-',
      width: 250,
    },
    {
      name: t('overdue'),
      sortable: false,
      selector: (row) => row?.overdue || '-',
      width: 250,
    },
    {
      name: t('status'),
      sortable: false,
      selector: (row) => row?.status || '-',
      width: 250,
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

      cell: (row, index) => <TableAction row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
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

  return (
    <>
      <TitleWrapper>
        <GoBack to="/buying" />
        <HeadTitle>{t('vendors')}</HeadTitle>
        <Wrapper>
          <FilterGroupIcons
            isShow={isShowFilter}
            handleFilter={() => setIsShowFilter((o) => !o)}
            handleRefresh={() => {
              setSearch('');
              setDisplayData(originalData); // Reset display data on refresh
            }}
          />
          <Button
            onClick={handleNewVendor}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize' }}
            startIcon={<AddIcon />}
          >
            {t('new')}
          </Button>
        </Wrapper>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop>
          {isShowFilter && (
            <>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="search"
                  label={t('search')}
                  placeholder={t('search')}
                  inputValue={search}
                  changehandler={(newValue) => handleSearch(newValue)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSubmitBtn onClick={handleFilter} text={t('filter')} />
              </Grid>
            </>
          )}
          <Grid item xs={12}>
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
          </Grid>
        </Grid>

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
      {/* {openQuickDlg && <QuickAddVendorModel open={openQuickDlg} setOpen={setOpenQuickDlg} />} */}
    </>
  );
};

export default VendorsMain;
const serviceTitles = ['name', 'organization_name', 'vendor code', 'email', 'balance', 'overdue', 'status', 'action'];
