import React, { useEffect, useState } from 'react';
import { Box, Grid, MenuItem, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useForm } from 'react-hook-form';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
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
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  // const [insuranceMenu, setInsuranceMenu] = useState(null);
  const [insuranceType, setInsuranceType] = useState('Active');
  // console.log(insuranceType);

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

  return (
    <>
      <InsuraneBoard />
      <TitleWrapper>
        <HeadTitle>{t('companies')}</HeadTitle>
        <Wrapper>
          {insurance_companies?.add && (
            <MuiSubmitBtn text={t('add_new')} onClick={() => navigate('/insurance/create')} />
          )}
          {insurance_policies?.view && (
            <MuiSubmitBtn text={t('policies')} onClick={() => navigate('/insurance/policy')} />
          )}
          <MuiIcon statusImage={<MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />} />
          <DropDown ddlist={list1} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('insurance'))}>export</MenuItem>
          </DropDown>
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
              label={t('search')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiSelect
              label={t('corporate_type')}
              name="corporate_type"
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="No Select">no select</MenuItem>
              {corporateTypeList?.map((item) => (
                <MenuItem value={item?.title}>{item.title}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={2}>
            <MuiSubmitBtn text={t('filter')} />
          </Grid>
        </Grid>
        <Box mt={3}>
          <MuiToggle>
            <ToggleButton value="active" onClick={() => setInsuranceType('Active')}>
              {t('active')}
              <sub>{`(${insuranceCompaniesList?.total_active_insuarnce_company})`}</sub>
            </ToggleButton>
            {insurance_companies_archived?.view && (
              <ToggleButton value="archived" onClick={() => setInsuranceType('Archived')}>
                {t('archived')}
                <sub>{`(${insuranceCompaniesList?.total_archived_insuarnce_company})`}</sub>
              </ToggleButton>
            )}
          </MuiToggle>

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
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="insurance" type="insurance" />}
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

const list1 = [
  {
    id: 1,
    title: 'classes',
    to: '',
  },
  {
    id: 2,
    title: 'share',
    to: '',
  },
];
