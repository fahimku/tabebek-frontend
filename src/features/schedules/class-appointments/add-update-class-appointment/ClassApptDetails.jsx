import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { getToday, toSeconds } from 'src/constants/helper';
import { GetAptDoctors, GetSingleClassAppt, UpdateSingleClassAppt } from '../config/ClassApptApi';
import { handleClassDocTime, handleClsObj } from '../config/ClassApptSlice';
import { appointmentStatusList } from '../../pages/appointments/components/utils/SaveAppointmentDetail';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import { handleServiceArr } from '../../pages/appointment-classes/add-update-appt-class';
import { handlePatientJson } from '../../pages/appointment-classes/config/ApptClassSlice';
import { GetApptStatus } from '../../add-update-appt/config/AddUpdateApptApi';
import { CalendarApptsDayView } from '../../appt-calendar/config/ApptCalendarApi';

const ClassApptDetails = ({ id, close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  const { classApptObj, docTimingList, aptClassDoctors } = useSelector((state) => state.ClassApptSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      staff_id: null,
      date: getToday(),
      start_time: '',
      end_time: '',
      appointment_status: '',
    },
  });

  useEffect(() => {
    if (!classApptObj?.id) {
      if (fetchRef.current) return;
      fetchRef.current = true;
      dispatch(GetSingleClassAppt(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const newObj = data?.data;
            setValue('date', newObj?.appointment_date);

            dispatch(GetApptStatus('Class Appointment'))
              ?.unwrap()
              .then(({ data }) => {
                var selected = data?.data?.find((i) => i?.id === newObj?.appointment_status);
                setValue('appointment_status', selected || null);
              });

            var filterData = [];
            newObj?.patients?.map((i) => {
              var obj = {
                ...i,
                status: 'prev',
                patient_id: i?.patient_information?.patient_id,
                first_name: i?.patient_information?.first_name,
                middle_name: i?.patient_information?.middle_name,
                family_name: i?.patient_information?.family_name,
                patient_mrn: i?.patient_information?.patient_mrn,
                iqama_id_no: i?.patient_information?.iqama_id_no,
                gender: i?.patient_information?.gender,
              };
              filterData.push({
                patientData: obj,
                serviceData: [],
              });
            });

            dispatch(
              handlePatientJson({
                check: 'updateList',
                newArr: filterData,
              })
            );

            dispatch(
              GetAptDoctors({
                sub_speciality_id: newObj?.sub_speciality_id,
                appointment_date: newObj?.appointment_date,
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  const findObj = data?.data?.find((i) => i?.id === newObj?.staff_id);
                  setValue('staff_id', findObj);
                  dispatch(
                    handleClassDocTime({
                      doctor: findObj,
                    })
                  );
                  setValue('start_time', {
                    time: newObj?.start_time?.slice(0, 5),
                    status: false,
                  });
                  setValue('end_time', {
                    time: newObj?.end_time?.slice(0, 5),
                    status: false,
                  });
                }
              });
          }
        });
    } else {
      const findObj = aptClassDoctors?.find((i) => i?.id === classApptObj?.staff_id);
      setValue('staff_id', findObj);
      setValue('date', classApptObj?.appointment_date);
      dispatch(
        handleClassDocTime({
          doctor: findObj,
        })
      );
      setValue('start_time', {
        time: classApptObj?.start_time?.slice(0, 5),
        status: false,
      });
      setValue('end_time', {
        time: classApptObj?.end_time?.slice(0, 5),
        status: false,
      });
      dispatch(GetApptStatus('Class Appointment'))
        ?.unwrap()
        .then(({ data }) => {
          var selected = data?.data?.find((i) => i?.id === classApptObj?.appointment_status);
          setValue('appointment_status', selected || null);
        });
    }
  }, []);

  const handleClassAptSave = (data) => {
    var pArr = [];
    assignPatientJson?.map((i) => {
      if (i?.patientData?.status !== 'prev') {
        pArr.push({
          id: i?.patientData?.id,
          type: 'New',
          patient_confirmed: i?.patientData?.patient_confirmed,
          appointment_status: i?.patientData?.appointment_status || apptStatusList[0]?.id || '',
          appointment_type: '',
        });
      }
    });

    const body = {
      id,
      obj: {
        appointment_date: moment(data?.date).format('DD-MM-YYYY'),
        start_time: data?.start_time?.time,
        duration: classApptObj?.duration,
        end_time: data?.end_time?.time,
        staff_id: data?.staff_id?.id,
        appointment_status: data?.appointment_status?.id || '',
        class_id: classApptObj?.class_id,
        speciality_id: classApptObj?.speciality_id,
        sub_speciality_id: classApptObj?.sub_speciality_id,
        // patients: pArr,
        patients: [],
        billing: handleServiceArr(classApptObj?.billing_services, 1),
        service_type: classApptObj?.service_type || '',
      },
    };
    dispatch(UpdateSingleClassAppt(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(CalendarApptsDayView({
            appointment_status: '',
            date: moment(getToday()).format("DD-MM-YYYY"),
            patient_id: '',
            practitioner_id: [watch("staff_id")?.id],
            sub_speciality_id: ''
          }))
          dispatch(handleClsObj());
          close();
        }
      });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleClassAptSave(data))}
      >
        <Grid item xs={12} sx={6} md={4}>
          <MuiTextField
            label={t('Speciality')}
            disabled={true}
            inputValue={classApptObj?.speciality_information?.name}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiTextField
            label={t('Sub Speciality')}
            disabled={true}
            inputValue={classApptObj?.sub_speciality_information?.name}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiTextField label={t('Duration')} disabled={true} inputValue={classApptObj?.duration} />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            disableClearable={true}
            list={aptClassDoctors}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            // changehandler={(newValue) => handleBulkDoc(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiAutoComplete
            name="start_time"
            label={t('Start Time')}
            disableClearable={true}
            isRequired={true}
            list={docTimingList}
            isOptionEqualToValue={(option, value) => option?.time === value?.time}
            getOptionDisabled={(value) => {
              if (watch('end_time')) {
                return value?.status || toSeconds(`${value?.time}`) >= toSeconds(`${watch('end_time')?.time}`);
              } else {
                return false;
              }
            }}
            getOptionLabel={(option) => option?.time || ''}
            // changehandler={(newValue) => handleSTChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiAutoComplete
            name="end_time"
            label={t('End Time')}
            isRequired={true}
            disableClearable={true}
            getOptionDisabled={(value) => {
              // return false;
              if (watch('start_time')) {
                return toSeconds(`${value?.time}`) <= toSeconds(`${watch('start_time')?.time}`);
              } else {
                return false;
              }
            }}
            list={docTimingList}
            isOptionEqualToValue={(option, value) => option?.time === value?.time}
            getOptionLabel={(option) => option?.time || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={4}>
          <MuiAutoComplete
            name="appointment_status"
            label={t('Appointment Status')}
            disableClearable={true}
            list={apptStatusList}
            getOptionLabel={(option) => option?.name || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            variant="outlined"
            type="button"
            text="Cancel"
            onClick={() => {
              dispatch(handleClsObj());
              close();
            }}
          />
          <MuiSubmitBtn variant="contained" text="Save" />
        </Grid>
      </Grid>
    </>
  );
};

export default ClassApptDetails;
