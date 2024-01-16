import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { AddApptClass, GetClassDocs, GetClassSpeciality, UpdateApptClass, ViewApptClass } from '../config/ApptClassApi';
import {
  handleClassApptFormData,
  handleClassApptTime,
  handleClsServicesApiCallingObj,
  handleSubSpList,
  resetServicesFlow,
} from '../config/ApptClassSlice';
import { getToday, toSeconds } from 'src/constants/helper';
import AssignedPatients from './assigned-patients/AssignedPatients';
import AssignedGlobalServices from './assigned-global-services/AssignedGlobalServices';
import { removeDuplicates } from 'src/utils/removeDuplicateValue';
import { toast } from 'react-toastify';
import ApptClassAvailability from './appt-class-availability';

const moment = require('moment');

const AddUpdateApptClass = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    BUTimingList,
    apptClassSpList,
    apptClassSubSpList,
    apptClassDoctorList,
    assignPatientJson,
    globalServiceList,
  } = useSelector((state) => state.ApptClassSlice);
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    getValues,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      start_date: getToday(),
      end_date: getToday(),
      start_time: '',
      end_time: '',
      patient_count: '',
      patient_limit: '1',
      session_count: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      patient_Limit: 1,
    },
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      dispatch(ViewApptClass(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            const [sHour, sMinute] = dataObj?.start_time.split(':');
            const [eHour, eMinute] = dataObj?.end_time.split(':');
            setValue('name', dataObj?.name);
            setValue('other_name', dataObj?.other_name);
            setValue('start_date', dataObj?.start_date);
            setValue('end_date', dataObj?.end_date);
            setValue('start_time', {
              time: `${sHour}:${sMinute}`,
              status: false,
            });
            setValue('end_time', {
              time: `${eHour}:${eMinute}`,
              status: false,
            });

            setValue('patient_count', dataObj?.patient_count);
            setValue('patient_limit', dataObj?.patient_count);

            setValue('session_count', dataObj?.session_count);
            setValue('speciality_id', {
              id: dataObj?.speciality_information?.id,
              speciality_name: dataObj?.speciality_information?.name,
            });
            setValue('sub_speciality_id', dataObj?.sub_speciality_information);

            dispatch(
              GetClassSpeciality({
                user_id: userData?.id,
                business_unit_id: userData?.default_login_business_unit_id,
              })
            )
              .unwrap()
              .then(({ data }) => {
                const subSp = data?.data.find((val) => val.id === dataObj?.speciality_information?.id);
                dispatch(handleSubSpList(subSp?.sub_specialities));

                dispatch(
                  GetClassDocs({
                    sub_speciality_id: dataObj?.sub_speciality_information?.id,
                    appointment_date: dataObj?.start_date || '',
                  })
                )
                  .unwrap()
                  .then(({ data: { data } }) => {
                    const docData = data?.find((val) => val.id === dataObj?.staff_id);
                    setValue('staff_id', docData);

                    dispatch(
                      handleClassApptTime({
                        check: 'docTime',
                        doctor: docData,
                      })
                    );
                  });
              });
          }
        });
    }
  }, []);

  useEffect(() => {
    dispatch(
      handleClsServicesApiCallingObj({
        specialty_id: watch('speciality_id')?.id || '',
        sub_speciality_id: watch('sub_speciality_id')?.id || '',
        practitioner_id: watch('staff_id')?.id || '',
      })
    );
  }, [watch('speciality_id'), watch('sub_speciality_id'), watch('staff_id')]);

  useEffect(() => {
    setValue('patient_count', assignPatientJson?.length);
  }, [assignPatientJson?.length]);

  useEffect(() => {
    dispatch(resetServicesFlow());
  }, []);

  const handleStartTimeOpen = () => {
    if (!watch('end_date')) {
      setError('end_date', true);
      setValue('start_time', null);
    }
    if (!watch('staff_id')) {
      setError('staff_id', true);
      setValue('start_time', null);
    } else {
      dispatch(
        handleClassApptTime({
          check: 'docTime',
          doctor: watch('staff_id'),
        })
      );
    }
  };

  const handleSTChange = (newValue) => {
    if (!watch('staff_id')) {
      setError('staff_id', true);
      setValue('start_time', null);
    } else {
      setValue('start_time', newValue);
    }
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body));
  };

  const handleSpChange = (newValue) => {
    dispatch(
      handleClassApptFormData({
        docId: watch('staff_id')?.id,
        classificationId: newValue?.classification?.id,
      })
    );
    setValue('sub_speciality_id', null);
    setValue('staff_id', '');
    dispatch(handleSubSpList(newValue?.sub_specialities));
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: watch('start_date') ? watch('start_date') : '',
      // practitioner_id: newValue?.id,
    };
    if (newValue) {
      dispatch(GetClassDocs(body));
    }
  };

  const handleStaffChange = (newValue) => {
    clearErrors('staff_id');
    dispatch(
      handleClassApptFormData({
        docId: newValue?.id,
        classificationId: watch('speciality_id')?.classification?.id,
      })
    );
    setValue('start_time', '');
    setValue('end_time', '');
  };

  const handleAddAppClass = (data) => {
    if (assignPatientJson?.length > Number(data.patient_limit)) {
      return toast.warn('Assigned Patients should be less then patient limit.');
    }
    var patientArr = [];
    var serviceArr = [];
    let isValidAllUsers = true;
    assignPatientJson?.forEach((item) => {
      if (item?.patientData?.id) {
        patientArr.push(item?.patientData?.id);
        item?.serviceData?.map((sItem) => {
          var pArr = [];
          assignPatientJson?.map((i) =>
            i?.serviceData?.map((s) => {
              if (s?.id === sItem?.id) {
                pArr.push(i?.patientData?.id);
              }
            })
          );
          serviceArr.push({
            id: sItem?.id,
            patient_id: pArr?.toString(),
            type: 'individual',
          });
        });
      } else {
        isValidAllUsers = false;
      }
    });
    if (!isValidAllUsers) {
      return toast.warn('Each user details should be full filled.');
    }

    globalServiceList?.forEach((gItem) => {
      serviceArr.push({
        id: gItem?.id,
        patient_id: assignPatientJson?.map((i) => i?.patientData?.id).toString(),
        type: 'global',
      });
    });
    const body = {
      id,
      obj: {
        name: data?.name,
        other_name: data?.other_name,
        patient_count: data?.patient_count,
        session_count: data?.session_count,
        start_date: moment(data?.start_date).format('DD-MM-YYYY'),
        end_date: moment(data?.end_date).format('DD-MM-YYYY'),
        start_time: data?.start_time?.time,
        end_time: data?.end_time?.time,
        staff_id: data?.staff_id?.id || '',
        speciality_id: data?.speciality_id?.id || '',
        sub_speciality_id: data?.sub_speciality_id?.id || '',
        patients: patientArr,
        services: removeDuplicates(serviceArr),
      },
    };

    if (id) {
      dispatch(UpdateApptClass(body))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(resetServicesFlow());
            navigate('/appointment-classes');
          }
        });
    } else {
      dispatch(AddApptClass(body?.obj))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(resetServicesFlow());
            navigate('/appointment-classes');
          }
        });
    }
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddAppClass(data))}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/appointment-classes" />
                {id ? t('Update Class') : t('Add Class')}
              </HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="name"
              label={t('Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="other_name"
              label={t('other_name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="patient_limit"
              label={t('Patient Limit')}
              type="number"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="session_count"
              label={t('Session Count')}
              disabled={true}
              type="number"
              // isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              isRequired={true}
              list={apptClassSpList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              changehandler={(newValue) => handleSpChange(newValue)}
              onOpen={() => handleSpOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="sub_speciality_id"
              label={t('Sub Speciality')}
              isRequired={true}
              list={apptClassSubSpList || []}
              disabled={!watch('speciality_id')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => handleSubSpChange(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('Practitioner')}
              isRequired={true}
              list={apptClassDoctorList || []}
              disabled={!watch('sub_speciality_id')}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => handleStaffChange(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="start_date"
              label={t('Start Date')}
              maxDate={watch('end_date')}
              // handleChange={(newValue) => handleStartDate(newValue)}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              minDate={watch('start_date')}
              handleChange={(newValue) => {
                clearErrors('end_date');
              }}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="start_time"
              label={t('Start Time')}
              disableClearable={true}
              isRequired={true}
              list={BUTimingList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionDisabled={(value) => {
                if (watch('end_time')) {
                  return value?.status || toSeconds(`${value?.time}`) >= toSeconds(`${watch('end_time')?.time}`);
                } else {
                  return false;
                }
              }}
              getOptionLabel={(option) => option?.time || ''}
              changehandler={(newValue) => handleSTChange(newValue)}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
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
              list={BUTimingList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionLabel={(option) => option?.time || ''}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <AssignedPatients formData={watch('speciality_id')} addPatientCount={watch('patient_count')} />
          </Grid>
          <Grid item xs={12}>
            <AssignedGlobalServices />
          </Grid>
          <Grid item xs={12}>
            <ApptClassAvailability watch={watch} control={control} />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="outlined" type="button" text="Cancel" />
            <MuiSubmitBtn variant="contained" text="Save" />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateApptClass;

// useEffect(() => {
//   if (!watch('speciality_id') || !watch('sub_speciality_id')) {
//     setValue('staff_id', '');
//   }
// }, [watch('speciality_id'), watch('sub_speciality_id')]);

{
  /* <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="patient_count"
              label={t('Patient Count')}
              disabled
              type="number"
              inputValue={assignPatientJson?.length}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid> */
}
