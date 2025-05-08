import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  Grid,
  MenuItem,
  TableCell,
  TableRow,
  TextField,
  ToggleButton,
  Typography,
} from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import Tab from '@mui/material/Tab';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AddIcon from '@mui/icons-material/Add';

import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import {
  HeadTitle,
  HtmlTooltip,
  MoreIcon,
  TitleWrapper,
  Wrapper,
  boxWrapper,
  dataTableStyle,
} from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiIcon from '../../../../components/ui/MuiIcon';
import MuiTable from '../../../../components/ui/MuiTable';
import MuiPagination from '../../../../components/form/MuiPagination';
import NoData from '../../../../components/ui/NoData';
import MuiModal from '../../../../components/ui/MuiModal';
import MuiToggle from '../../../../components/ui/MuiToggle';
import { DeletePolicy, FindInsurance, GetPolicies, RestorePolicy } from './config/PolicyApi';
import ImportModal from '../../../../components/ui/ImportModal';
import { ExportFile } from '../../../../services/shared/SharedApi';
import DropDown from '../../../../components/ui/DropDown';
import GoBack from '../../../../components/ui/GoBack';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { IconButton } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handlePolicyFilters, resetPolicyFilters } from './config/PolicySlice';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTable from 'react-data-table-component';
import MuiChip from 'src/components/form/MuiChip';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import TableAction from './components/TableAction';
import { renderOption } from 'src/utils/formateStrings';

const PolicyMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { policiesList, policyFilters } = useSelector((state) => state.PolicySlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const loginBusinessUnit = logedinBusinessunitList[0]?.id;
  // console.log(policiesList);

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [policyType, setPolicyType] = useState('Active');
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [insuranceList, setInsuranceList] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const policyRef = useRef(null);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: policyType,
  };
  const pBody = {
    status: policyFilters?.status || '',
    search: policyFilters?.search || '',
    code: policyFilters?.code || '',
    type: policyFilters?.type || '',
    insruance_id: policyFilters?.insruance_id?.id || '',
    business_unit_id: loginBusinessUnit || '',
    sort_column: policyFilters?.sort_column || '',
    sort_type: policyFilters?.sort_type || '',

    limit: rowsPerPage1,
    start_point: page1,
  };
  useEffect(() => {
    dispatch(GetPolicies(pBody));
  }, [page1, rowsPerPage1, policyType]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePolicy({
          id: actionId,
          type: policyType === 'Active' ? 'delete' : 'forceDelete',
        })
      ).then(() => {
        dispatch(GetPolicies(pBody));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    dispatch(handlePolicyFilters(data));
  };
  useEffect(() => {
    if (!policyRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = policyRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      ref={policyRef}
      onSubmit={handleSubmit((data) => fetchList(loginBusinessUnit))}
    >
      {/* <Grid item xs={12} sm={6} md={3}>
        <Autocomplete
          id="business_unit_id"
          name="business_unit_id"
          size={'small'}
          options={logedinBusinessunitList}
          getOptionLabel={(option) => option.name || ''}
          value={policyFilters?.business_unit_id}
          onChange={(_, value) => {
            handleFilter({ check: 'business_unit_id', value });

            if (value) {
              dispatch(FindInsurance(value?.id))
                .unwrap()
                .then(({ data }) => {
                  if (data?.success) {
                    setInsuranceList(data?.data);
                  }
                });
            } else {
              handleFilter({ check: 'insruance_id', value: '' });
            }
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Business Unit"
              variant="outlined"
              focused
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        />
      </Grid> */}
      <Grid item xs={12} sm={6} md={3}>
        <Autocomplete
          disabled={!loginBusinessUnit}
          id="insruance_id"
          name="insruance_id"
          size={'small'}
          options={insuranceList || []}
          getOptionLabel={(option) => option.name || ''}
          value={policyFilters?.insruance_id}
          onChange={(_, value) => {
            handleFilter({ check: 'insruance_id', value });
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Insurance"
              variant="outlined"
              focused
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <MuiTextField
          inputValue={policyFilters?.code || ''}
          changehandler={(value) => {
            handleFilter({ check: 'code', value });
          }}
          label="Code"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <MuiTextField
          inputValue={policyFilters?.search || ''}
          changehandler={(value) => {
            handleFilter({ check: 'search', value });
          }}
          label="Search"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Autocomplete
          size="small"
          options={['Active', 'Archived']}
          getOptionLabel={(option) => option || ''}
          value={policyFilters?.status}
          onChange={(event, newValue) => {
            handleFilter({ check: 'status', value: newValue });
          }}
          renderInput={(params) => <TextField focused {...params} label={t('Status')} placeholder="" />}
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  const handleStatusPayers = (status) => {
    var color = '';
    var bgColor = '';
    if (status === 'Active') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else {
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)';
    }

    return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
  };

  const TableNameField = ({ row }) => {
    const handlePatientNavigate = () => {
      navigate(`/insurance/policy/update/${row?.id}`);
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
        <HtmlTooltip title={<Typography> {`${`${row?.code}` || '-'}`} </Typography>}>
          <span>{`${`${row?.code}` || '-'} `}</span>
        </HtmlTooltip>
      </Typography>
    );
    return <CustomTableCell value={name} />;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => <TableNameField row={row} />,
      selector: (row) => `${row?.code}` || '-',
    },
    {
      name: 'Policy Code',
      sortable: false,
      omit: false,
      // cell: (row) => <TableNameField row={row} />,
      selector: (row) => `${row?.policy_number}` || '-',
    },
    {
      name: 'Policy Name',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={row?.policy_holder_name || ''} />,
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      grow: 4,
      cell: (row) => <CustomTableCell value={renderOption(row)} />,
      selector: (row) => row?.name || '-',
    },
    {
      name: 'Expiry Date',
      sortable: false,
      omit: false,
      grow: 3,
      selector: (row) => (row?.expiry_date ? moment(row?.expiry_date).format('DD-MM-YYYY') : '-'),
    },

    {
      name: 'Status',
      sortable: false,
      omit: false,

      cell: (row) => handleStatusPayers(row?.status),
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
      cell: (row) => <TableAction fetchList={fetchList} selectedItem={row} />,

      allowOverflow: true,
      button: true,
    },
  ];

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    pBody.start_point = page - 1;
    fetchList(loginBusinessUnit, pBody);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    pBody.start_point = 0;
    pBody.limit = newPerPage;
    setRowsPerPage1(newPerPage);
    fetchList(loginBusinessUnit);
  }, []);

  const fetchList = (BuID) => {
    setLoading(true);

    dispatch(GetPolicies(pBody))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  const handleReset = () => {
    const filter = {
      status: '',
      search: '',
      code: '',
      type: '',
      insruance_id: '',
      business_unit_id: loginBusinessUnit,
      sort_column: 'code', // static
      sort_type: 'asc', // static
    };
    dispatch(
      resetPolicyFilters({
        filter,
      })
    );
    pBody.code = filter?.code;
    pBody.insruance_id = filter?.insruance_id;
    pBody.limit = 10;
    pBody.start_point = 0;
    pBody.search = filter?.search;
    pBody.sort_column = filter?.sort_column;
    pBody.sort_type = filter?.sort_type;
    pBody.status = filter?.status;
    pBody.type = filter?.type;
    fetchList();
  };

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  useEffect(() => {
    if (logedinBusinessunitList.length > 0) {
      const firstBusinessUnit = logedinBusinessunitList[0] || '';

      // Call the filter and dispatch the API only if a valid business unit is found
      if (firstBusinessUnit) {
        dispatch(FindInsurance(firstBusinessUnit.id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setInsuranceList(data.data);
              fetchList(firstBusinessUnit.id);
            }
          });
      }
    }
  }, [logedinBusinessunitList]);
  useEffect(() => {
    const firstBusinessUnit = logedinBusinessunitList[0] || '';
    dispatch(FindInsurance(firstBusinessUnit?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setInsuranceList(data.data);
          fetchList(firstBusinessUnit?.id);
        }
      });
  }, []);

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance-dashboard" />
          {t('policies')}
        </HeadTitle>
        <Wrapper>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('filter')}
              </Typography>
            }
          >
            <IconButton
              sx={{
                backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
                color: (t) => (isShow ? t.palette.secondary.main : ''),
              }}
              onClick={() => setIsShow(!isShow)}
            >
              <FilterAltIcon />
            </IconButton>
          </HtmlTooltip>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('clear_filter')}
              </Typography>
            }
          >
            <IconButton onClick={handleReset}>
              <FilterAltOffIcon />
            </IconButton>
          </HtmlTooltip>
          <MuiSubmitBtn
            text={t('new')}
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => navigate('/insurance/policy/create')}
          />

          <IconButton onClick={(e) => setShow(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        {/* menu */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
          <MenuItem onClick={() => dispatch(ExportFile('insurance_policy'))}>export</MenuItem>
        </DropDown>

        {isShow && filters}
        <Box pt={2}>
          <DataTable
            title=""
            columns={visibleColumns}
            data={policiesList?.data}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={totalRows}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
            direction="auto"
            fixedHeaderScrollHeight="75vh"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            customStyles={dataTableStyle}
          />
          <DataTableSettingModal
            open={open}
            close={() => setOpen(false)}
            tableColums={tableColums}
            omittedColumns={omittedColumns}
            preDisabled={['Policy Code']}
            handleCheckboxChange={handleCheckboxChange}
          />
        </Box>

        <ImportModal open={show1} close={() => setShow1(false)} name="policy" type="insurance_policy" />
      </Box>
    </>
  );
};

export default PolicyMain;

// const Titles = ['policy code', 'policy name', 'insurance company', 'expiry date', 'status', 'action'];

{
  /* <Box mt={3}>
<TabContext value={policyType}>
  <TabList sx={{ mb: 2 }} onChange={(_, value) => setPolicyType(value)} aria-label="lab API tabs example">
    <Tab
      label={
        <span>
          {' '}
          {t('active')}
          {` (${policiesList?.total_active_policy || 0})`}
        </span>
      }
      value="Active"
    />

    <Tab
      label={
        <span>
          {' '}
          {t('archived')}
          {` (${policiesList?.total_archived_policy || 0})`}
        </span>
      }
      value="Archived"
    />
  </TabList>
</TabContext>

{policiesList?.total_rows !== 0 ? (
  <>
    <MuiTable headlist={Titles}>
      {policiesList?.data?.map((item) => (
        <TableRow key={item?.id}>
          <TableCell>{item?.policy_number}</TableCell>
          <TableCell>{item?.policy_holder_name}</TableCell>
          <TableCell>{item?.name}</TableCell>
          <TableCell>{item?.expiry_date}</TableCell>
          <TableCell
            sx={{
              color: (t) => (item?.status === 'Active' ? t.palette.success.light : t.palette.error.main),
            }}
          >
            {item?.status}
          </TableCell>
          <TableCell align="center">
            <MuiIcon
              statusImage={<BorderColorIcon onClick={() => navigate(`/insurance/policy/update/${item?.id}`)} />}
            />
            <MuiIcon
              statusImage={
                <DeleteIcon
                  onClick={() => {
                    setActionId(item?.id);
                    setOpenDelete(true);
                  }}
                />
              }
            />
            {/* {policyType === "Archived" ? (
              <MuiIcon
                statusImage={
                  <SettingsBackupRestoreIcon
                    onClick={() =>
                      dispatch(RestorePolicy(item?.id)).then(() => {
                        dispatch(GetPolicies(body));
                      })
                    }
                  />
                }
              />
            ) : (
              ""
            )} */
}
//       </TableCell>
//     </TableRow>
//   ))}
// </MuiTable>
// <MuiPagination
//   page={page1}
//   rowsPerPage={rowsPerPage1}
//   setPage={setPage1}
//   setRowsPerPage={setRowsPerPage1}
//   label={t('policies per page')}
//   count={policiesList?.total_rows}
// />
// </>
// ) : ( */}
//   <NoData value={policyType === 'Active' ? t('active policies companies') : t('archived policies companies')} />
// )}
// </Box>
// <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
// <Typography align="center">{t('delete_confirmation_msg')}</Typography>
// </MuiModal>
