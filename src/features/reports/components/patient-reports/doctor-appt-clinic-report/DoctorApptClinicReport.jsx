import {
  Autocomplete,
  Box,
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
import { multiDownloadXLSX } from 'src/utils/fileFunctions';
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
    // Flatten the array
    var docPatientArr = [];
    var flattenedArray =
      docApptClinicSummaryList?.data &&
      docApptClinicSummaryList?.data?.length > 0 &&
      docApptClinicSummaryList?.data?.reduce((result, row) => {
        const added_note_performance = (parseFloat(row?.added_note) / (row?.patient_info?.length * 2)) * 100;
        const added_attended_performance = (parseFloat(row?.attendance_count) / parseFloat(row?.total_count)) * 100;

        result.push([
          row?.doctor_name || '-',
          row?.patient_info?.length || 0,
          row?.scheduled_count || 0,
          row?.confirmed_count || 0,
          row?.arrived_count || 0,
          row?.visited_count || 0,
          row?.attendance_count || 0,
          row?.signature_count || 0,
          row?.reschedule_count || 0,
          row?.absent_count || 0,
          row?.walk_in_count || 0,
          row?.no_show_count || 0,
          row?.cancelled_count || 0,
          row?.total_count || 0,
          row?.added_note || 0,
          parseFloat(row?.total_count || 0) - parseFloat(row?.added_note || 0) || 0,
          `${Number(added_note_performance ? Math.round(added_note_performance) : 0)} %`,
          `${Number(added_attended_performance ? Math.round(added_attended_performance) : 0)} %`,
        ]);
        row?.patient_info &&
          row?.patient_info?.length > 0 &&
          row?.patient_info?.map((item) => {
            var pName = `${item?.patient_mrn || '-'} - ${item?.first_name || ''} ${item?.middle_name || ''} ${
              item?.family_name || ''
            } `;
            docPatientArr.push([
              row?.doctor_name || '-',
              pName || '-',
              item?.iqama_id_no || '-',
              item?.phone || '-',
              item?.country_name || '-',
              item?.total > 1 ? 'YES' : 'NO' || '-',
              item?.total || 0,
              item?.signature_count || 0,
            ]);
          });

        return result;
      }, []);
    flattenedArray?.push(['']);
    flattenedArray?.push([
      'Total',
      docApptClinicObj?.patientCount,
      docApptClinicObj?.schdlCount,
      docApptClinicObj?.ConfirmCount,
      docApptClinicObj?.arrivCount,
      docApptClinicObj?.visitCount,
      docApptClinicObj?.addedAttendanceCount,
      docApptClinicObj?.addedSignatured,
      docApptClinicObj?.addedRescheduleCount,
      docApptClinicObj?.addedAbsentCount,
      docApptClinicObj?.walkinCount,
      docApptClinicObj?.noshowCount,
      docApptClinicObj?.cancelCount,
      docApptClinicObj?.tatolCount,
      docApptClinicObj?.addedNoteCount,
      docApptClinicObj?.missingNoteCount,
      `${Number(docApptClinicObj?.addedNotePerformancePercent ? docApptClinicObj?.addedNotePerformancePercent : 0)} %`,
      `${Number(
        docApptClinicObj?.addedAttendPerformancePercent ? docApptClinicObj?.addedAttendPerformancePercent : 0
      )} %`,
    ]);

    var titles = [
      'Practitioner',
      '# of patients',
      'Scheduled',
      'Confirmed',
      'Arrived',
      'Visited',
      'Attended',
      'Signatured',
      'Reschedule',
      'Absent',
      'Walk in',
      'No Show',
      'Cancelled',
      'Total',
      'Added Note',
      'Missing Note',
      'Notes Performance(%)',
      'Attended Performance(%)',
    ];
    var docPatientTitles = ['Practitioner', 'Patient', 'Patient ID', 'Phone', 'Nationality', 'Is Duplicate', 'Appointments', 'Signatured'];

    var multiDArr = [
      {
        name: 'Main',
        arr: [titles, ...(flattenedArray || [])],
      },
      {
        name: 'Patients',
        arr: [docPatientTitles, ...(docPatientArr || [])],
      },
    ];

    await multiDownloadXLSX(multiDArr, 'PractitionerApptClinicSummary');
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
        <SearchInvoicePatient fetchData={handlePatientName} />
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
        <DoctorApptClinicReportTableFooter />
      </Box>
    </>
  );
};

export default DoctorApptClinicReport;
