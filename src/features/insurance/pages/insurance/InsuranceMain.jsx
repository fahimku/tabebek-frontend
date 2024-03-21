import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  IconButton,
  MenuItem,
  Tab,
  TableCell,
  TableRow,
  Tabs,
  ToggleButton,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useForm } from 'react-hook-form';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import {
  HeadTitle,
  MoreIcon,
  TitleWrapper,
  Wrapper,
  boxWrapper,
  tabBox,
} from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiIcon from '../../../../components/ui/MuiIcon';
import MuiTable from '../../../../components/ui/MuiTable';
import MuiPagination from '../../../../components/form/MuiPagination';
import NoData from '../../../../components/ui/NoData';
import MuiModal from '../../../../components/ui/MuiModal';
import MuiToggle from '../../../../components/ui/MuiToggle';
import InsuraneBoard from './components/InsuraneBoard';
import { DeleteInsuranceCompany, GetInsuranceCompanies, RestoreInsuranceCompany } from './config/InsuranceApi';
import MuiSelect from '../../../../components/form/MuiSelect';
import DropDown from '../../../../components/ui/DropDown';
import { ExportFile } from '../../../../services/shared/SharedApi';
import ImportModal from '../../../../components/ui/ImportModal';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { TabPanel } from 'src/components/ui/TabPanel';
import InsuranceActiveTable from './insurance-active-table';

const InsuranceMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control } = useForm();
  const { insuranceCompaniesList } = useSelector((state) => state.InsuranceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies, insurance_companies_archived, insurance_policies } = roleHasPermissionList;

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [isShow, setIsShow] = useState(true);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  // const [insuranceMenu, setInsuranceMenu] = useState(null);
  const [insuranceType, setInsuranceType] = useState('Active');
  const [value, setValue] = useState(0);
  // console.log(insuranceType);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: insuranceType,
    search: '',
    corporate_type: '',
  };

  useEffect(() => {
    dispatch(GetInsuranceCompanies(body));
  }, [page1, rowsPerPage1, insuranceType]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteInsuranceCompany({
          id: actionId,
          type: insuranceType === 'Active' ? 'delete' : 'forceDelete',
        })
      ).then(() => {
        dispatch(GetInsuranceCompanies(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    body.corporate_type = data.corporate_type === 'No Select' ? '' : data.corporate_type;
    body.search = data.search;
    dispatch(GetInsuranceCompanies(body));
  };

  //   const handleCustomerStatus = (statusId) => {
  //     dispatch(ChangeCustomerStatus(statusId)).then(() => {
  //       dispatch(GetCustomers(body));
  //     });
  //   };
  const clearFilters = () => {
    reset();
  };

  const tabs = [
    {
      label: `${t('Active')}(${insuranceCompaniesList?.total_active_insuarnce_company || 0})`,
      TabPanel: <InsuranceActiveTable tableData={insuranceCompaniesList?.data} />,
      isShow: true,
    },
    {
      label: `${t('Archived')}(${insuranceCompaniesList?.total_archived_insuarnce_company || 0})`,
      TabPanel: <>Coming Soon</>,
      isShow: true,
    },
  ];

  return (
    <>
      {/* <InsuraneBoard /> */}
      <TitleWrapper>
        <HeadTitle>{t('companies')}</HeadTitle>
        <Wrapper>
          {insurance_companies?.add && (
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => navigate('/insurance/create')}
            />
          )}
          <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>Filter</HeadTitle>
          <Wrapper>
            <IconButton
              sx={{
                backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
                color: (t) => (isShow ? t.palette.secondary.main : ''),
              }}
              onClick={() => setIsShow(!isShow)}
            >
              <FilterAltIcon />
            </IconButton>
            <IconButton onClick={() => clearFilters()}>
              <FilterAltOffIcon />
            </IconButton>
          </Wrapper>
        </TitleWrapper>
        <PermissionsGate access={insurance_companies?.view}>
          <Grid
            container
            spacing={2}
            marginTop
            marginBottom
            component="form"
            noValidate
            onSubmit={handleSubmit(handleFilter)}
          >
            <Grid item xs={6} md={3}>
              <MuiTextField
                name="search"
                label={t('Search')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiSelect
                label={t('corporate_type')}
                name="corporate_type"
                control={control}
                rules={{
                  required: false,
                }}
              >
                <MenuItem value="">Choose</MenuItem>
                {corporateTypeList?.map((item) => (
                  <MenuItem value={item?.title}>{item.title}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={2}>
              <MuiSubmitBtn text={t('filter')} />
            </Grid>
            <Grid item xs={12}>
              <Box sx={tabBox}>
                <Tabs value={value} onChange={handleChange} aria-label="insurance">
                  {tabs?.map((v, i) => (
                    <Tab
                      label={v?.label}
                      sx={{
                        display: v?.isShow ? 'block' : 'none',
                      }}
                      value={i}
                    />
                  ))}
                </Tabs>
              </Box>
            </Grid>
            <Grid item xs={12}>
              {tabs?.map((v, i) => (
                <TabPanel
                  sx={{
                    display: v?.isShow ? 'block' : 'none',
                  }}
                  value={value}
                  index={i}
                >
                  {v.TabPanel}
                </TabPanel>
              ))}
            </Grid>
          </Grid>
          <Box mt={3}>

            {insuranceCompaniesList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={Titles}>
                  {insuranceCompaniesList?.data?.map((item, index) => (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.code}</TableCell>
                      <TableCell>{item?.provider_code}</TableCell>
                      <TableCell
                        sx={{
                          ':hover': {
                            color: (t) => t.palette.primary.main,
                            cursor: 'pointer',
                          },
                        }}
                        onClick={() => navigate(`/insurance/update/${item?.id}`)}
                      >
                        {item?.name}
                      </TableCell>
                      <TableCell>{item?.company_type}</TableCell>
                      <TableCell>{item?.policy_count}</TableCell>
                      <TableCell>{item?.user_count}</TableCell>
                      <TableCell
                        sx={{
                          color: (t) => (item?.status === 'Active' ? t.palette.success.light : t.palette.error.main),
                        }}
                      >
                        {item?.status}
                      </TableCell>
                      <TableCell align="center">
                        {insurance_companies?.edit && (
                          <MuiIcon
                            statusImage={<BorderColorIcon onClick={() => navigate(`/insurance/update/${item?.id}`)} />}
                          />
                        )}
                        {insurance_companies?.delete && (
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
                        )}
                        {/* {insurance_companies?.view && (
                        <MuiIcon
                          statusImage={
                            <VisibilityIcon
                              onClick={() =>
                                navigate(`/insurance/view/${item?.id}`)
                              }
                            />
                          }
                        />
                      )} */}
                        {insuranceType === 'Archived' && (
                          <MuiIcon
                            statusImage={
                              <SettingsBackupRestoreIcon
                                onClick={() =>
                                  dispatch(RestoreInsuranceCompany(item?.id)).then(() => {
                                    dispatch(GetInsuranceCompanies(body));
                                  })
                                }
                              />
                            }
                          />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </MuiTable>
                <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={setPage1}
                  setRowsPerPage={setRowsPerPage1}
                  label={t('insurance_companies_per_page')}
                  count={insuranceCompaniesList?.total_rows}
                />
              </>
            ) : (
              <NoData
                value={insuranceType === 'Active' ? t('active_insurance_companies') : t('archived_insurance_companies')}
              />
            )}
          </Box>
        </PermissionsGate>
      </Box>
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="insurance" type="insurance" />}

      <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
        {insurance_policies?.view && <MenuItem onClick={() => navigate('/insurance/policy')}>{t('Policies')}</MenuItem>}
        {/* <MenuItem onClick={() => setShow1(true)}>classes</MenuItem>
        <MenuItem onClick={() => setShow1(true)}>share</MenuItem> */}
        <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>
        <MenuItem onClick={() => dispatch(ExportFile('insurance'))}>Export</MenuItem>
      </DropDown>
    </>
  );
};

export default InsuranceMain;

const Titles = ['code', 'provider_code', 'name', 'corporate_type', 'Policy count', 'user count', 'status', 'action'];
const corporateTypeList = [
  {
    id: 1,
    title: 'Insurance',
  },
  {
    id: 1,
    title: 'TPA',
  },
  {
    id: 1,
    title: 'Creditor',
  },
];
