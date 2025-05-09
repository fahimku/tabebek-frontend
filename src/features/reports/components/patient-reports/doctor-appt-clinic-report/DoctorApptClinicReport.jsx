import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetBuSpSubSpAndStaff,
  GetDoctorApptClinicReport,
  GetReportBUApi,
} from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import DoctorApptClinicReportTable from './DoctorApptClinicReportTable';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { useRef } from 'react';
import { singleDownloadXLSX } from 'src/utils/fileFunctions';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import DoctorApptClinicReportTableFooter from './DoctorApptClinicReportTableFooter';

const DoctorApptClinicReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_specality_ids: '',
      patient_id: '',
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
    docApptClinicSummaryList,
    docApptClinicObj,
  } = useSelector((state) => state.ReportsSlice);  

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isClear, setIsClear] = useState(false);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || '',
    staff_ids: [],
    sub_specality_ids: '',
    patient_id: '',
    start_date: getDateFormate(getToday()),
    end_date: getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });
    var subsp = watch('sub_specality_ids')?.id ? [watch('sub_specality_ids')?.id] : '';

    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.sub_specality_ids = subsp;
    body.staff_ids = arr;
    body.patient_id = watch('patient_id');
    body.rowsPerPage = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

    dispatch(GetDoctorApptClinicReport(body))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
    dispatch(
      handleSpSubSpStaff({
        check: 'sp',
        newData: reportSpecialityList[0],
      })
    );
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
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
                sub_specality_ids: '',
                staff_ids: [],
                patient_id: '',
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
              };

              dispatch(GetDoctorApptClinicReport(body))
                .unwrap()
                .then(({ data }) => {
                  setLoading(false);
                });
            });
        });
    } else {
      dispatch(
        handleSpSubSpStaff({
          check: 'sp',
          newData: reportSpecialityList[0],
        })
      );
    }
  }, []);

  const hanldeFilters = () => {
    fetchList();
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const downloadExcel = async () => {
    const statusList = docApptClinicSummaryList?.appointment_satus || [];
    const dataList = docApptClinicSummaryList?.data || [];
  
    const docPatientArr = [];
  
    const flattenedArray = dataList?.reduce((result, row) => {
      const notePerformance = (parseFloat(row?.added_note) / (row?.patient_info?.length * 2)) * 100;
      const attendedPerformance = (parseFloat(row?.attendance_count) / parseFloat(row?.total_appointments)) * 100;
  
      const dynamicStatusValues = statusList.map((status) => row?.[status.name] || 0);
  
      result.push([
        row?.doctor_name || '-',
        row?.patient_info?.length || 0,
        ...dynamicStatusValues,
        row?.total_appointments || 0,
        row?.added_note || 0,
        parseFloat(row?.total_appointments || 0) - parseFloat(row?.added_note || 0),
        `${Number(notePerformance ? Math.round(notePerformance) : 0)} %`,
        `${Number(attendedPerformance ? Math.round(attendedPerformance) : 0)} %`,
      ]);
  
      // Flatten patient info
      row?.patient_info?.forEach((item) => {
        const pName = `${item?.patient_mrn || '-'} - ${item?.first_name || ''} ${item?.middle_name || ''} ${item?.family_name || ''}`;
        docPatientArr.push([
          row?.doctor_name || '-',
          pName.trim(),
          item?.iqama_id_no || '-',
          item?.phone || '-',
          item?.country_name || '-',
          item?.total > 1 ? 'YES' : 'NO',
          item?.total || 0,
          item?.signature_count || 0,
        ]);
      });
  
      return result;
    }, []);
  
    // Build dynamic headers from appointment_satus
    const titles = [
      'Practitioner',
      '# of patients',
      ...statusList.map((status) => status.name),
      'Total',
      'Added Note',
      'Missing Note',
      'Notes Performance(%)',
      'Attended Performance(%)',
    ];
  
    // Calculate totals row dynamically
    const totalPatients = dataList.reduce((acc, row) => acc + (row?.patient_info?.length || 0), 0);
    const totalAppointments = dataList.reduce((acc, row) => acc + parseFloat(row?.total_appointments || 0), 0);
    const totalAddedNotes = dataList.reduce((acc, row) => acc + parseFloat(row?.added_note || 0), 0);
    const totalMissingNotes = dataList.reduce(
      (acc, row) => acc + ((row?.patient_info?.length * 2 || 0) - parseFloat(row?.added_note || 0)),
      0
    );
    const notePerformance = totalPatients > 0 ? Math.round((totalAddedNotes / (totalPatients * 2)) * 100) : 0;
    const totalAttendance = dataList.reduce((acc, row) => acc + parseFloat(row?.attendance_count || 0), 0);
    const attendancePerformance = totalAppointments > 0 ? Math.round((totalAttendance / totalAppointments) * 100) : 0;
  
    const statusTotals = statusList.map((status) =>
      dataList.reduce((acc, row) => acc + parseFloat(row?.[status.name] || 0), 0)
    );
  
    flattenedArray.push(['']);
    flattenedArray.push([
      'Total',
      totalPatients,
      ...statusTotals,
      totalAppointments,
      totalAddedNotes,
      totalMissingNotes,
      `${notePerformance} %`,
      `${attendancePerformance} %`,
    ]);
  
    const docPatientTitles = ['Practitioner', 'Patient', 'Patient ID', 'Phone', 'Nationality', 'Is Duplicate', 'Appointments', 'Signatured'];
  
    const multiDArr = [
      {
        name: 'Main',
        arr: [titles, ...(flattenedArray || [])],
      },
      {
        name: 'Patients',
        arr: [docPatientTitles, ...(docPatientArr || [])],
      },
    ];

    console.log(multiDArr,"multiDArr");
    
  
    await singleDownloadXLSX(multiDArr, 'PractitionerApptClinicSummary');
  };
  
  const handleClear = () => {
    setIsClear(true);
    setValue('business_unit_id', reportBUList[0]?.id);
    setValue('sub_specality_ids', '');
    setValue('staff_ids', [] );
    setValue('start_date', getToday());
    setValue('end_date', getToday());
    setValue('patient_id', '');
    setValue('speciality_id', '');
    dispatch(
      handleSpSubSpStaff({
        check: 'doc',
        newData: [],
      })
    );
    setRowsPerPage(10);

    const bodyObj = {
      business_unit_id: reportBUList[0]?.id,
      staff_ids: [],
      sub_specality_ids: '',
      patient_id: '',
      start_date: getDateFormate(getToday()),
      end_date: getDateFormate(getToday()),
    };
    dispatch(GetDoctorApptClinicReport(bodyObj))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
    
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => hanldeFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            dispatch(GetBuSpSubSpAndStaff(newValue?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                // console.log({ data });
                // if (data?.length > 0) {
                //   setValue('speciality_id', data[0]);
                //   var subSp = data[0]?.sub_specialities?.length > 0 ? data[0]?.sub_specialities[0] : '';
                //   setValue('sub_specality_ids', subSp);
                // }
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
          label={t('speciality')}
          // disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          changehandler={(newValue) => {
            var subSp = newValue?.sub_specialities?.length > 0 ? newValue?.sub_specialities[0] : '';
            setValue('sub_specality_ids', subSp || '');
            dispatch(
              handleSpSubSpStaff({
                check: 'sp',
                newData: newValue || null,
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
          name="sub_specality_ids"
          label={t('Sub Speciality')}
          // disableClearable={true}
          list={reportSubSpecialityList}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => {
            if (newValue) {
              dispatch(
                handleSpSubSpStaff({
                  check: 'sub',
                  newData: newValue,
                })
              );
            }
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          name="staff_ids"
          control={control}
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportDoctorList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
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
      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear}/>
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
        {/* <MuiSubmitBtn 
          marginLeft="4px" 
          text={t('clear')}
          onClick={() => handleClear()}
        /> */}
        <Button
          onClick={handleClear} 
          variant="outlined" 
          // color="secondary" 
          sx={{ ml: 2 }}>
          {t('clear')}
      </Button>
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Practitioner Appointment Clinic Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <DoctorApptClinicReportTable
          tableData={docApptClinicSummaryList}
          filters={filters}
          loading={loading}
          buId={watch('business_unit_id')?.id || ''}
          subSpId={watch('sub_specality_ids')?.id ? [watch('sub_specality_ids')?.id] : ''}
          defaultStart={watch('start_date')}
          defaultEnd={watch('end_date')}
        />
        {!loading && <DoctorApptClinicReportTableFooter />}
      </Box>
    </>
  );
};

export default DoctorApptClinicReport;
