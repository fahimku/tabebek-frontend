import React, { useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import MuiPagination from '../../../../components/form/MuiPagination';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../../components/ui/MuiTable';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiToggle from '../../../../components/ui/MuiToggle';
import { DeleteService, GetServices, RestoreSoftDelete } from './config/ServicesApi';
import NoData from '../../../../components/ui/NoData';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import MuiIcon from '../../../../components/ui/MuiIcon';
import MuiModal from '../../../../components/ui/MuiModal';
import { handleServiceClone } from './config/ServiceSlice';
import DropDown from '../../../../components/ui/DropDown';
import ImportModal from '../../../../components/ui/ImportModal';
import { ExportFile } from '../../../../services/shared/SharedApi';
import GoBack from '../../../../components/ui/GoBack';
import AddIcon from '@mui/icons-material/Add';

const ServicesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { servicesList } = useSelector((state) => state.ServiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, service_share_with_branch } = roleHasPermissionList;
  // console.log(servicesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [serviceType, setServiceType] = useState('Active');
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [show, setShow] = useState(null);
  const [show1, setShow1] = useState(null);
  const [search, setSearch] = useState('');

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: serviceType,
    search: search,
  };

  useEffect(() => {
    dispatch(GetServices(body));
    dispatch(handleServiceClone(null));
    if (isConfirm) {
      dispatch(
        DeleteService({
          actionId,
          type: serviceType === 'Active' ? 'delete' : 'forceDelete',
        })
      ).then(() => {
        dispatch(GetServices(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [page1, rowsPerPage1, serviceType, isConfirm]);

  // useEffect(() => {
  //   if (search === "") {
  //     dispatch(GetServices(body));
  //     dispatch(handleServiceClone(null));
  //   }
  // }, [search]);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/services" />
                {t('services')}
              </HeadTitle>
              <Wrapper>
                {services?.add && (
                  <MuiSubmitBtn
                    text="new"
                    type="button"
                    width="5rem"
                    height="2rem"
                    textSize="16px"
                    startIcon={<AddIcon />}
                    onClick={() => navigate('/services/list/create')}
                  />
                )}
                <IconButton onClick={(event) => setShow(event.currentTarget)}>
                  <MoreIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={6} md={4}>
            <MuiTextField name="search" label={t('search')} changehandler={setSearch} />
          </Grid>
          <Grid item xs={2}>
            <MuiSubmitBtn text={t('search')} onClick={() => dispatch(GetServices(body))} />
          </Grid>
        </Grid>
        <Box mt={3}>
          <MuiToggle>
            <ToggleButton value="active" sx={{ display: 'block' }} onClick={() => setServiceType('Active')}>
              {t('active')} <sub>{`(${servicesList?.total_active_service})`}</sub>
            </ToggleButton>
            <ToggleButton value="archived" sx={{ display: 'block' }} onClick={() => setServiceType('Archived')}>
              {t('archived')}
              <sub>{`(${servicesList?.total_archived_service})`}</sub>
            </ToggleButton>
          </MuiToggle>
          {servicesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {servicesList?.data?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.service_code}</TableCell>
                    <TableCell>{item.other_code}</TableCell>
                    <TableCell>
                      {item.service_description_english}
                      {'/'}
                      {item.service_description_arabic}
                    </TableCell>
                    <TableCell>{item.service_type}</TableCell>
                    <TableCell>{item.classification}</TableCell>
                    <TableCell>{item.price}</TableCell>
                    <TableCell align="center">
                      {services?.add && (
                        <MuiIcon
                          statusImage={
                            <ContentCopyIcon
                              onClick={() => {
                                dispatch(handleServiceClone(item?.id));
                                navigate(`/services/list/create`);
                              }}
                            />
                          }
                        />
                      )}
                      {services?.edit && (
                        <MuiIcon
                          statusImage={
                            <BorderColorIcon
                              onClick={() => {
                                navigate(`/services/list/update/${item?.id}`);
                              }}
                            />
                          }
                        />
                      )}
                      {services?.delete && (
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
                      {serviceType === 'Archived' && (
                        <MuiIcon
                          statusImage={
                            <SettingsBackupRestoreIcon
                              onClick={() =>
                                dispatch(RestoreSoftDelete(item?.id)).then(() => {
                                  dispatch(GetServices(body));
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
                label={t('services_per_page')}
                count={servicesList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('active_services')} />
          )}
        </Box>
      </Box>

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="services" type="service" />}

      <DropDown ddWidth="7rem" control={show} setcontrol={setShow}>
        {service_share_with_branch?.view && (
          <MenuItem onClick={() => navigate('/services/list/shared-list')}>{t('Branch Share')}</MenuItem>
        )}
        <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>
        <MenuItem onClick={() => dispatch(ExportFile('service'))}>Export</MenuItem>
      </DropDown>
    </>
  );
};

export default ServicesMain;

const serviceTitles = [
  'service_code',
  'other_code',
  'service_desc',
  'service_type',
  'classification',
  'price',
  'action',
];
