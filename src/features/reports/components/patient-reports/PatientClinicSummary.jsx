import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  GetPatientClinicReport,
  ExportPatientClinicNoteSummary,
} from '../../config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import { handleSpSubSpStaff } from '../../config/ReportsSlice';
import MuiPagination from 'src/components/form/MuiPagination';

const PatientClinicSummary = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    selectedStaff,
    patientClinicReportList,
  } = useSelector((state) => state.ReportsSlice);
  console.log(patientClinicReportList);

  const [show, setShow] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  useEffect(() => {
    if ((userData?.id && reportBUList?.length === 0) || reportSpecialityList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          dispatch(GetBuSpSubSpAndStaff(buId))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                handleSpSubSpStaff({
                  check: 'sp',
                  newData: data[0],
                })
              );
              const body = {
                business_unit_id: buId,
                speciality_id: data[0]?.id,
                sub_speciality_id: data[0]?.sub_specialities[0]?.id,
                starff_ids: [],
                start_point: 0,
                limit: 10,
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
              };
              dispatch(GetPatientClinicReport(body));
            });
        });
    } else {
      var arr = [];
      selectedStaff?.map((item) => {
        arr.push(item?.id);
      });

      const body = {
        business_unit_id: watch('branch') || reportBUList[0]?.id,
        speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
        sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
        starff_ids: arr,
        start_point: page1,
        limit: rowsPerPage1,
        start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
        end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
      };

      dispatch(GetPatientClinicReport(body));

      dispatch(
        handleSpSubSpStaff({
          check: 'sp',
          newData: reportSpecialityList[0],
        })
      );
    }
  }, [page1, rowsPerPage1]);

  const hanldeFilters = (data) => {
    setPage1(0);
    setRowsPerPage1(10);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: data?.branch?.id || reportBUList[0]?.id,
      speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_point: 0,
      limit: 10,
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };
    // console.log(body);
    dispatch(GetPatientClinicReport(body));
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('branch') || reportBUList[0]?.id,
      speciality_id: watch('speciality_id') || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id') || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_point: 0,
      limit: 10,
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };

    dispatch(ExportPatientClinicNoteSummary(body));
    setShow(null);
  };

  const handleReset = () => {};

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => hanldeFilters(data))}
          onReset={() => handleReset()}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/reports" />
                Patient Clinic Note Summary
              </HeadTitle>
              <Wrapper>
                <IconButton onClick={(event) => setShow(event.currentTarget)}>
                  <MoreIcon />
                </IconButton>

                {/* menu */}
                <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                  <MenuItem>Export as PDF</MenuItem>
                  <MenuItem onClick={() => downloadExcel()}>Export as Excel</MenuItem>
                </DropDown>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="branch"
              label={t('Branch')}
              disableClearable={true}
              list={reportBUList}
              getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
              changehandler={(newValue) => {
                dispatch(GetBuSpSubSpAndStaff(newValue?.id))
                  .unwrap()
                  .then(({ data: { data } }) => {
                    dispatch(
                      handleSpSubSpStaff({
                        check: 'sp',
                        newData: data[0],
                      })
                    );
                  });
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              disableClearable={true}
              list={reportSpecialityList}
              getOptionLabel={(option) => option?.speciality_name || reportSpecialityList[0]?.speciality_name || ''}
              changehandler={(newValue) => {
                dispatch(
                  handleSpSubSpStaff({
                    check: 'sp',
                    newData: newValue,
                  })
                );
                dispatch(
                  handleSpSubSpStaff({
                    check: 'doc',
                    newData: [],
                  })
                );
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_speciality_id"
              label={t('Sub Speciality')}
              disableClearable={true}
              list={reportSubSpecialityList || []}
              getOptionLabel={(option) => option?.name || reportSubSpecialityList[0]?.name || ''}
              changehandler={(newValue) => {
                dispatch(
                  handleSpSubSpStaff({
                    check: 'sub',
                    newData: newValue,
                  })
                );
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={reportDoctorList || []}
              disableCloseOnSelect={true}
              getOptionLabel={(option) => option?.name || ''}
              value={selectedStaff}
              onChange={(_, newValue) => {
                dispatch(
                  handleSpSubSpStaff({
                    check: 'doc',
                    newData: newValue,
                  })
                );
              }}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label="Practitioner" placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiDatePicker
              name="start_date"
              label={t('start_date')}
              maxDate={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              minDate={watch('start_date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn marginLeft="0px" text={t('filter')} />
          </Grid>
          <Grid item xs={12}>
            {patientClinicReportList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={headTitles}>
                  {patientClinicReportList?.data?.map((item) => (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.staff_information?.name}</TableCell>
                      <TableCell>{item?.appointment_information?.speciality}</TableCell>
                      <TableCell>{item?.appointment_information?.appointment_id}</TableCell>
                      <TableCell>{item?.patient_information?.patient_mrn}</TableCell>
                      <TableCell>{item?.patient_information?.first_name}</TableCell>
                      <TableCell>{item?.appointment_information?.visit_time}</TableCell>
                      <TableCell>{item?.appointment_information?.visit_id}</TableCell>
                      <TableCell>{item?.diagnosis}</TableCell>
                      <TableCell>{item?.chiefcomplaint}</TableCell>
                      <TableCell>{item?.template_note?.length !== 0 ? 'Yes' : 'No'}</TableCell>
                    </TableRow>
                  ))}
                </MuiTable>
                <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={setPage1}
                  setRowsPerPage={setRowsPerPage1}
                  label={t('Patient Clinic Note Reports Per Page')}
                  count={patientClinicReportList?.total_rows}
                />
              </>
            ) : (
              <NoData value={t('summary')} />
            )}
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PatientClinicSummary;

const headTitles = [
  'Practitioner Name',
  'Speciality',
  'Appointment No.',
  'Patient MRN',
  'Patient Name',
  'Visit Date',
  'Claim ID',
  'Diagonosis',
  'Chief Complaints',
  'Clinic Notes',
];

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
