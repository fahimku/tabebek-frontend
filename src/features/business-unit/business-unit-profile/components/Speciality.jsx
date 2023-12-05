import React, { useState, useEffect } from 'react';
import {
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Autocomplete,
  Grid,
  FormGroup,
  Typography,
} from '@mui/material';
import { customInput, customTable, gridStyle, iconStyle, tableCellIcons } from '../../../comapny-profile/profile.style';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import DeleteIcon from '@mui/icons-material/Delete';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddSpeciality,
  DeleteSpeciality,
  GetBusinessUnitSpecialities,
  GetClassification,
  GetSingleSpeciality,
  GetSpecialities,
  GetSubSpecialities,
  UpdateSpeciality,
} from '../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import NoData from '../../../../components/ui/NoData';
import { toast } from 'react-toastify';
import MuiModal from '../../../../components/ui/MuiModal';
import { t } from 'i18next';
import { HeadTitle, TableWrapper, TitleWrapper } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import MuiPagination from '../../../../components/form/MuiPagination';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';

const Speciality = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const {
    classificationsList,
    singleBusinessUnitData,
    specialitiesList,
    subSpecialitiesList,
    businessUnitSpecialitiesList,
    singleSpeciality,
  } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_classification } = roleHasPermissionList;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [actionId, setActionId] = useState(false);
  const [check, setCheck] = useState();
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [specialitiesObj, setspecialitiesObj] = useState({
    business_unit_id: singleBusinessUnitData?.id,
    speciality_id: '',
    sub_speciality_ids: [],
    classification_id: '',
    assign_service_invoice: null,
    chief_complaint_required: null,
    assessment_required: null,
    dental_tab_activity_required: null,
    triage_tab_required: null,
  });

  let body = {
    id: id,
    pagination: {
      start_point: page,
      limit: rowsPerPage,
    },
  };

  useEffect(() => {
    if (singleBusinessUnitData?.id) {
      dispatch(GetClassification(body));
      dispatch(GetBusinessUnitSpecialities(body));
      dispatch(GetSpecialities(id));
    }
    // dispatch(GetSubSpecialities(specialitiesList[0]?.id));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteSpeciality(actionId)).then(() => {
        dispatch(GetBusinessUnitSpecialities(body));
        setIsConfirm(false);
        setOpenDelete(false);
        handleReset();
      });
    }
  }, [isConfirm]);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    setspecialitiesObj({
      ...specialitiesObj,
      [name]: checked,
    });
  };

  const handleUpdate = (spId) => {
    dispatch(GetSingleSpeciality(spId)).then(
      ({
        payload: {
          data: { data },
        },
      }) => {
        setspecialitiesObj({
          speciality_id: data?.speciality_id,
          sub_speciality_ids: data?.sub_speciality_ids,
          classification_id: data?.classification_id,
          assign_service_invoice: data?.assign_service_invoice,
          chief_complaint_required: data?.chief_complaint_required,
          assessment_required: data?.assessment_required,
          dental_tab_activity_required: data?.dental_tab_activity_required,
          triage_tab_required: data?.triage_tab_required,
        });
        setCheck(true);
      }
    );
  };

  const handleSpeciality = () => {
    if (classificationsList?.total_rows !== 0) {
      if (
        specialitiesObj?.speciality_id !== '' &&
        specialitiesObj?.sub_speciality_ids?.length !== 0 &&
        specialitiesObj?.classification_id !== ''
      ) {
        const body1 = {
          id: singleSpeciality?.id,
          obj: {
            business_unit_id: singleBusinessUnitData?.id,
            speciality_id: specialitiesObj?.speciality_id,
            sub_speciality_ids: specialitiesObj?.sub_speciality_ids,
            classification_id: specialitiesObj?.classification_id,
            assign_service_invoice: specialitiesObj?.assign_service_invoice,
            chief_complaint_required: specialitiesObj?.chief_complaint_required,
            assessment_required: specialitiesObj?.assessment_required,
            dental_tab_activity_required: specialitiesObj?.dental_tab_activity_required,
            triage_tab_required: specialitiesObj?.triage_tab_required,
          },
        };
        if (check) {
          dispatch(UpdateSpeciality(body1)).then(() => {
            dispatch(GetBusinessUnitSpecialities(body));
            setspecialitiesObj({
              speciality_id: '',
              sub_speciality_ids: [],
              classification_id: '',
              assign_service_invoice: null,
              chief_complaint_required: null,
              assessment_required: null,
              dental_tab_activity_required: null,
              triage_tab_required: null,
            });
            setCheck(false);
          });
        } else {
          dispatch(AddSpeciality(body1.obj)).then(() => {
            dispatch(GetBusinessUnitSpecialities(body));
            setspecialitiesObj({
              speciality_id: '',
              sub_speciality_ids: [],
              classification_id: '',
              assign_service_invoice: null,
              chief_complaint_required: null,
              assessment_required: null,
              dental_tab_activity_required: null,
              triage_tab_required: null,
            });
            setCheck(false);
          });
        }
      } else {
        toast.warning('Please fill add fields..!');
      }
    } else {
      toast.warning('Please add classification first..!');
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    const body = {
      id: id,
      pagination: {
        start_point: newPage,
        limit: rowsPerPage,
      },
    };
    dispatch(GetBusinessUnitSpecialities(body));
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
    const body = {
      id: id,
      pagination: {
        start_point: page,
        limit: parseInt(event.target.value),
      },
    };
    dispatch(GetBusinessUnitSpecialities(body));
  };

  const handleReset = () => {
    setspecialitiesObj({
      speciality_id: '',
      sub_speciality_ids: [],
      classification_id: '',
      assign_service_invoice: null,
      chief_complaint_required: null,
      assessment_required: null,
      dental_tab_activity_required: null,
      triage_tab_required: null,
    });
    setCheck(false);
  };

  return (
    <>
      <PermissionsGate access={business_unit_classification?.edit || business_unit_classification?.add}>
        <Grid container spacing={2} marginBottom marginTop>
          <Grid item xs={12} md={4}>
            <Autocomplete
              focused
              name="speciality"
              size="sm"
              sx={customInput}
              options={specialitiesList}
              getOptionLabel={(option) => option.name || ''}
              defaultValue={specialitiesObj?.speciality_id || ''}
              value={specialitiesObj?.speciality_id || ''}
              onChange={(e, value) => {
                setspecialitiesObj({
                  ...specialitiesObj,
                  speciality_id: value,
                  sub_speciality_ids: [],
                });
                dispatch(GetSubSpecialities(value.id));
                // setspecialitiesObj({
                //   ...specialitiesObj,
                //   sub_speciality_ids: [],
                // });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  sx={customInput}
                  label={t('Speciality')}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              focused
              name="sub speciality"
              multiple
              filterSelectedOptions
              size="sm"
              disable
              // sx={customInput}
              options={subSpecialitiesList}
              getOptionLabel={(option) => option.name || ''}
              defaultValue={specialitiesObj?.sub_speciality_ids || []}
              value={specialitiesObj?.sub_speciality_ids || []}
              onChange={(_, value) => {
                setspecialitiesObj({
                  ...specialitiesObj,
                  sub_speciality_ids: value,
                });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  sx={customInput}
                  label={t('Sub Speciality')}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: '',
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              focused
              name="classification"
              size="sm"
              sx={customInput}
              options={classificationsList?.data || []}
              getOptionLabel={(option) => option.name || ''}
              defaultValue={specialitiesObj?.classification_id || ''}
              value={specialitiesObj?.classification_id || ''}
              onChange={(e, value) => {
                setspecialitiesObj({
                  ...specialitiesObj,
                  classification_id: value,
                });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  sx={customInput}
                  label={t('Classification')}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="assign_service_invoice"
                    checked={specialitiesObj.assign_service_invoice || ''}
                    onChange={handleChange}
                  />
                }
                label={t('assign_service_to_invoice')}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="chief_complaint_required"
                    checked={specialitiesObj.chief_complaint_required || ''}
                    onChange={handleChange}
                  />
                }
                label={t('chief_complaint')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="assessment_required"
                    checked={specialitiesObj.assessment_required || ''}
                    onChange={handleChange}
                  />
                }
                label={t('assessment_required')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="dental_tab_activity_required"
                    checked={specialitiesObj.dental_tab_activity_required || ''}
                    onChange={handleChange}
                  />
                }
                label={t('dental_tab_activity_required')}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    size="sm"
                    name="triage_tab_required"
                    checked={specialitiesObj.triage_tab_required || ''}
                    onChange={handleChange}
                  />
                }
                label={t('triage_tab_required')}
              />
            </FormGroup>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              margin: { xs: '15px 0', xxl: '20px 0', xxxl: '30px 0' },
              textAlign: 'right',
            }}
          >
            <Button
              variant="contained"
              sx={{
                fontSize: '12px',
                marginRight: { xs: '0', md: '1rem' },
                marginBottom: { xs: '1rem', md: '0' },
                height: '40px',
                width: { xs: '100%', md: '8rem' },
              }}
              onClick={handleSpeciality}
            >
              {check ? t('update') : t('save')}
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: '12px',
                height: '40px',
                width: { xs: '100%', md: '8rem' },
                backgroundColor: '#FF706F',
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={handleReset}
            >
              {t('reset')}
            </Button>
          </Grid>
        </Grid>
      </PermissionsGate>

      {businessUnitSpecialitiesList?.total_rows !== 0 ? (
        <>
          <TableWrapper>
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>{t('speciality')}</TableCell>
                  <TableCell>{t('sub_speciality')}</TableCell>
                  <TableCell align="center">{t('action')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {businessUnitSpecialitiesList?.data?.map((item) => (
                  <TableRow hover key={item.id}>
                    <TableCell>{item.speciality_name}</TableCell>
                    <TableCell>{item.sub_specialities}</TableCell>
                    <TableCell>
                      {roleHasPermissionList?.business_unit_speciality?.edit && (
                        <BorderColorIcon sx={iconStyle} onClick={() => handleUpdate(item.id)} />
                      )}
                      {roleHasPermissionList?.business_unit_speciality?.delete ? (
                        <DeleteIcon
                          sx={iconStyle}
                          onClick={() => {
                            setActionId(item.id);
                            setOpenDelete(true);
                          }}
                        />
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableWrapper>
          <MuiPagination
            page={page}
            rowsPerPage={rowsPerPage}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            label={t('speciality_per_page')}
            count={businessUnitSpecialitiesList?.total_rows}
          />
        </>
      ) : (
        <NoData value={t('specialities')} />
      )}
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default Speciality;
