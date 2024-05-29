import React, { useCallback, useEffect, useState } from 'react';
import { Grid, MenuItem, Typography, Button, IconButton, Tooltip } from '@mui/material';
import i18next, { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiModal from '../../../../components/ui/MuiModal';
import { HeadTitle, HtmlTooltip, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import { GetCustomerGroups, GetCustomers } from './config/CustomerGroupApi';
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
// import TableAction from './components/TableAction';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import TableAction from './components/TableAction';
import GoBack from 'src/components/ui/GoBack';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
// import QuickAddCustomerModel from './components/QuickAddCustomerModel';

const CustomersGroupMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
  // const [serviceType, setServiceType] = useState("Active");
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(true);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [list, setList] = useState([]);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    search: '',
  };

  const fetchList = () => {
    dispatch(GetCustomerGroups())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLoading(false);
          setList(data?.data);
          setDisplayData(data?.data);
        }
      });
  };

  useEffect(() => {
    setLoading(true);
    fetchList();
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      // dispatch(DeleteCustomer(actionId)).then(() => {
      //   fetchList();
      //   setIsConfirm(false);
      //   setOpenDelete(false);
      // });
    }
  }, [isConfirm]);

  // const handleFilter = (data) => {
  //   body.search = data.search || '';
  //   fetchList();
  // };

  const handleFilter = useCallback(
    (data) => {
      const newArr = list?.filter((item) => {
        const groupName =
          !data || (item?.name && item?.name.toString().toLowerCase().includes(data.toString().toLowerCase()));

        return groupName;
      });

      setDisplayData(newArr);
    },
    [list]
  );

  const TableNameField = ({ row }) => {
    const handlePatientNavigate = () => {
      navigate(`/customer-groups-edit/${row?.id}`);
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
      name: 'Customer Group Name',
      sortable: false,
      selector: (row) => row?.name || '-',
      cell: (row, index) => <TableNameField {...{ row }} />,
    },
    {
      name: 'Parent Group',
      sortable: false,
      selector: (row) => row?.parent_information?.name || '-',
    },
    {
      name: 'Is Group',
      sortable: false,
      selector: (row) => (row?.is_group ? 'Yes' : 'No'),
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
        <HeadTitle>{t('Customers Groups')}</HeadTitle>
        <Wrapper>
          {customers?.add && (
            <Button
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('/customer-groups-add')}
            >
              {t('New')}
            </Button>
          )}
          {/* <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton> */}
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('customer'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      <PermissionsGate access={customers?.view}>
        <Box sx={boxWrapper}>
          {/* <Box sx={{ display: 'flex', justifyContent: 'end', mb: '.8rem' }}>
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
                if (watch('search') === '') {
                  return;
                }
                setValue('search', '');
                fetchList();
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
          </Box> */}

          <Grid container marginTop={0} spacing={2} marginBottom>
            <Grid item xs={6}>
              <MuiTextField
                name="search"
                label={t('Search')}
                placeholder="Search Group Name..."
                changehandler={handleFilter}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>

          <DataTable
            title={''}
            columns={visibleColumns}
            data={displayData}
            pagination
            paginationComponent={CustomTablePagination}
            direction="auto"
            responsive
            subHeaderAlign="right"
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
        preDisabled={['Customer Group Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CustomersGroupMain;
