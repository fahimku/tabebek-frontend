import React, { useEffect, useState } from 'react';
import { Box, Grid, MenuItem, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';

import MuiPagination from '../../../../components/form/MuiPagination';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../../components/ui/MuiTable';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiToggle from '../../../../components/ui/MuiToggle';
import { DeletePackage, GetPackages, RestorePackageSoftDelete } from './config/PackagesApi';
import NoData from '../../../../components/ui/NoData';
import MuiIcon from '../../../../components/ui/MuiIcon';
import MuiModal from '../../../../components/ui/MuiModal';
import { handlePackageClone, handlePackageSingleServices } from './config/PackagesSlice';
import DropDown from '../../../../components/ui/DropDown';
import { ExportFile } from '../../../../services/shared/SharedApi';
import ImportModal from '../../../../components/ui/ImportModal';
import GoBack from '../../../../components/ui/GoBack';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';

const PackagesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, watch } = useForm();
  const { packagesList } = useSelector((state) => state.PackagesSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { packages, package_share_with_branch } = roleHasPermissionList;
  // console.log(packagesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [serviceType, setServiceType] = useState('Active');
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: serviceType,
    search: watch('search') || '',
  };

  useEffect(() => {
    dispatch(GetPackages(body));
    dispatch(handlePackageClone(null));
    if (isConfirm) {
      dispatch(
        DeletePackage({
          actionId,
          type: serviceType === 'Active' ? 'delete' : 'forceDelete',
        })
      ).then(() => {
        dispatch(GetPackages(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [page1, rowsPerPage1, serviceType, isConfirm]);

  const handleFilter = () => {
    dispatch(GetPackages(body));
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services" />
          {t('packages')}
        </HeadTitle>
        <Wrapper>
          {packages?.view && (
            <MuiSubmitBtn
              text={t('new_package')}
              onClick={() => {
                dispatch(
                  handlePackageSingleServices({
                    check: 'reset',
                  })
                );
                navigate('/services/packages/list/create');
              }}
            />
          )}
          {package_share_with_branch?.view && (
            <MuiSubmitBtn text={t('branch_share')} onClick={() => navigate('/services/packages/shared-list')} />
          )}
          <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
          {/* menu */}
          <DropDown ddlist={[]} control={show} setcontrol={setShow}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('package'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <PermissionsGate access={packages?.view}>
        <Grid container component="form" spacing={2} noValidate onSubmit={handleSubmit(() => handleFilter())}>
          <Grid item xs={6} md={6} xl={3}>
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
          <Grid item xs={2}>
            <MuiSubmitBtn text={t('search')} />
          </Grid>
        </Grid>
        <Box mt={2}>
          <MuiToggle>
            <ToggleButton value="active" sx={{ display: 'block' }} onClick={() => setServiceType('Active')}>
              {t('active')} <sub>{`(${packagesList?.total_active_package})`}</sub>
            </ToggleButton>
            <ToggleButton value="archived" sx={{ display: 'block' }} onClick={() => setServiceType('Archived')}>
              {t('archived')}
              <sub>{`(${packagesList?.total_archived_package})`}</sub>
            </ToggleButton>
          </MuiToggle>
          {packagesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {packagesList?.data?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.package_code}</TableCell>
                    <TableCell>{item.other_code}</TableCell>
                    <TableCell>{item.package_description_english}</TableCell>
                    <TableCell>{item.start_date}</TableCell>
                    <TableCell>{item.end_date}</TableCell>
                    <TableCell>{item.classification}</TableCell>
                    <TableCell>{item.price}</TableCell>
                    <TableCell align="center">
                      <MuiIcon
                        statusImage={
                          <ContentCopyIcon
                            onClick={() => {
                              dispatch(handlePackageClone(item?.id));
                              navigate(`/services/packages/list/create`);
                            }}
                          />
                        }
                      />
                      <MuiIcon
                        statusImage={
                          <BorderColorIcon
                            onClick={() => {
                              navigate(`/services/packages/update/${item?.id}`);
                            }}
                          />
                        }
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
                      {serviceType === 'Archived' ? (
                        <MuiIcon
                          statusImage={
                            <SettingsBackupRestoreIcon
                              onClick={() =>
                                dispatch(RestorePackageSoftDelete(item?.id)).then(() => {
                                  dispatch(GetPackages(body));
                                })
                              }
                            />
                          }
                        />
                      ) : (
                        ''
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
                label={t('services_per_page')}
                count={packagesList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('active_Packages')} />
          )}
        </Box>
      </PermissionsGate>
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <ImportModal open={show1} close={() => setShow1(false)} name="packages" type="package" />
    </>
  );
};

export default PackagesMain;

const serviceTitles = [
  'package_code',
  'other_code',
  'package_desc',
  'start_date',
  'end_date',
  'classification',
  'price',
  'action',
];
