import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../components/ui/DropDown';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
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
          // onClick={() => setShow1(true)}
          >
            import
          </MenuItem>
          <MenuItem
          // onClick={() => dispatch(ExportFile("customer"))}
          >
            export
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const Menu2 = ({ navigate, id, setOpenDelete, setDeleteID }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);

  const handleDelete = () => {
    setOpenDelete(true);
    setDeleteID(id);
    setMenu(null);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="5rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => navigate(`update-vendor/${id}`)}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
      )}
    </>
  );
};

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

  const handleNewVendor = () => {
    navigate('/vendors/add-vendor');
  };

  const handleSearch = (newValue) => {
    setSearch(newValue);
    body.search = newValue;
    fetchList();
  };

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Organization Name',
      sortable: false,
      selector: (row) => row?.vendor_name || '-',
    },
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.vendor_code || '-',
    },
    {
      name: 'Email',
      sortable: false,
      selector: (row) => row?.primary_email_id || '-',
    },
    {
      name: 'Performa Balance',
      sortable: false,
      selector: (row) => row?.balance || '-',
    },
    {
      name: 'status',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Overdue',
      sortable: false,
      selector: (row) => row?.overdue || '-',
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
        <Menu2
          navigate={navigate}
          id={row?.id}
          setDeleteID={setDeleteID}
          setOpenDelete={setOpenDelete}
          fetchList={fetchList}
        />
      ),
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
        <GoBack to="/accounts" />
        <HeadTitle>{t('vendors')}</HeadTitle>
        <Wrapper>
          <Button onClick={() => handleNewVendor()} size="small" variant="outlined" startIcon={<AddIcon />}>
            {t('New')}
          </Button>
          <Menu1 />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginBottom>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'end', mb: '.8rem' }}>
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
                  handleSearch(' ');
                }}
              >
                <FilterAltOffIcon />
              </IconButton>
            </Box>
          </Grid>
          {isShowFilter && (
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="search"
                label={t('search')}
                placeholder="search here"
                inputValue={search}
                changehandler={(newValue) => handleSearch(newValue)}
              />
            </Grid>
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

        {/* {vendorsList?.length !== 0 ? (
          <>
            <MuiTable headlist={serviceTitles}>
              {vendorsList?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.vendor_name}</TableCell>
                  <TableCell>{item?.organization_name}</TableCell>
                  <TableCell>{item?.vendor_code}</TableCell>
                  <TableCell>{item?.primary_email_id}</TableCell>
                  <TableCell>{item?.balance}</TableCell>
                  <TableCell>{item?.status}</TableCell>
                  <TableCell>{item?.overdue}</TableCell>
                  <TableCell align="center">
                    <Menu2 navigate={navigate} id={item?.id} />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page}
              rowsPerPage={rowsPerPage}
              setPage={setPage}
              setRowsPerPage={setRowsPerPage}
              label={t('vendors per page')}
              count={vendorsList?.length}
            />
          </>
        ) : (
          <NoData value={t('vendors')} />
        )} */}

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

export default VendorsMain;
const serviceTitles = ['name', 'organization_name', 'vendor code', 'email', 'balance', 'overdue', 'status', 'action'];
