import React, { useState } from 'react';
import { Grid, MenuItem, keyframes } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import { country_list, patient_country_list } from 'src/services/shared/SharedObjects';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { toast } from 'react-toastify';
import { appointmentStatusList, appointmentTypeList } from '../../appointments/components/utils/SaveAppointmentDetail';
import { ageCalculator, getDateFormate, getToday } from 'src/constants/helper';
import { CreateAptForTempPatient } from '../config/TemporaryAptApi';
import {
  handleAppointmentData,
  handleAptList,
  handleStaffDurationList,
  openCreateAppointment,
} from '../../appointments/config/AppointmentSlice';
import { handleOnlineRequestList } from '../config/TemporaryAptSlice';
import { useEffect } from 'react';
import { GetPractitioner, GetStaffTimeSlot } from '../../appointments/config/AppointmentApi';

const AddTempPatient = ({ tempAptData, setIsTempPatient }) => {
  const dispatch = useDispatch();
  const {
    appointmentData,
    subspecialitiesWithIdList,
    aptFilters,
    aptSpecialitiesList,
    staffTimeSlotList,
    staffdurationList,
  } = useSelector((state) => state.AppointmentSlice);
  const { randomCode } = useSelector((state) => state.SharedSlice);
  const { tempMrnCode } = useSelector((state) => state.TemporaryAptSlice);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      appointment_date: appointmentData?.appointment_date,
      appointment_status: appointmentStatusList[0],
      appointment_type: appointmentTypeList[0],
      comment: '',
      consent_form: '',
      country_id: null,
      date_of_birth: '',
      duration: appointmentData?.duration || '',
      end_time: appointmentData?.end_time,
      first_name: tempAptData?.name || '',
      last_name: '',
      gender: '',
      id_type: '',
      iqama_id_no: '',
      phone: tempAptData?.phone || '',
      reminder_profile: '',
      resource: '',
      search: '',
      service_type: 'Consultation',
      start_time: appointmentData?.start_time?.start_time || '',
      specialty_id: aptFilters?.speciality_id,
      sub_specialty_id: appointmentData?.sub_specialty_id,
      staff_id: appointmentData?.staff_id,
      visit_type: '',
    },
  });

  const [subspecList, setSubspecList] = useState(subspecialitiesWithIdList);
  const [staffList, setStaffList] = useState(subspecialitiesWithIdList[0]?.doctorInfo);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValue('sub_specialty_id', aptSpecialitiesList[0]?.sub_specialities[0]?.id);
    setValue('duration', appointmentData?.duration);
    const nString = tempAptData?.national_id.toString();
    if (nString?.charAt(0) === '1') {
      setValue('iqama_id_no', tempAptData?.national_id);
      setValue('id_type', 'ID');
    } else if (nString?.charAt(0) === '2') {
      setValue('iqama_id_no', tempAptData?.national_id);
      setValue('id_type', 'Iqama');
    } else if (nString?.charAt(0)) {
      setValue('iqama_id_no', tempAptData?.national_id);
      setValue('id_type', 'Other Id');
    } else {
      setValue('iqama_id_no', '');
      setValue('id_type', '');
    }
  }, []);

  const handleIqamaId = (newValue) => {
    var string = newValue?.toString();
    if (watch('id_type') === 'ID') {
      if (string?.charAt(0) !== '1') toast.warn('id must start with 1.');
      else {
        setValue('iqama_id_no', newValue);
      }
    } else if (watch('id_type') === 'Iqama') {
      if (string?.charAt(0) !== '2') toast.warn('iqama number must start with 2.');
      else {
        setValue('iqama_id_no', newValue);
      }
    } else {
      setValue('iqama_id_no', newValue);
    }
  };

  const handleDate = (newValue) => {
    var arr = [];
    subspecialitiesWithIdList?.map((item) => {
      arr.push({
        id: item?.id,
        name: item?.name,
      });
    });

    const docBody = {
      date: getDateFormate(newValue) || getToday(),
      sub_speciality_id: arr,
      speciality_id: aptFilters?.speciality_id,
      start_time: appointmentData?.start_time?.start_time,
    };

    dispatch(GetPractitioner(docBody))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('staff_id');
          setStaffList(data?.data[0]?.doctorInfo, data?.data[0]?.doctorInfo[0]);
          dispatch(
            GetStaffTimeSlot({
              date: getDateFormate(newValue),
              staff_id: data?.data[0]?.doctorInfo[0],
            })
          )
            .unwrap()
            .then(({ data: { data } }) => {
              data?.map((item) => {
                if (`${item?.start_time}:00` === newValue?.start_time && item?.status) {
                  dispatch(handleStaffDurationList(item?.duration_endtime));
                  dispatch(
                    handleAppointmentData({
                      check: 'startTime',
                      value: item,
                    })
                  );
                  dispatch(
                    handleAppointmentData({
                      check: 'duration',
                      value: item?.duration_endtime[1],
                    })
                  );
                }
              });
            });
        }
      });
  };

  const handleSubSpeciality = (newValue) => {
    aptSpecialitiesList
      ?.filter((item) => item?.id === newValue)
      .map((item) => {
        setValue('sub_specialty_id', item?.sub_specialities[0]?.id);
        setValue('staff_id', item?.sub_specialities[0]?.doctorInfo[0]?.name);
        setSubspecList(item?.sub_specialities);
        setStaffList(item?.sub_specialities[0]?.doctorInfo);
      });
  };

  const handleStartTime = (newValue) => {
    dispatch(handleStaffDurationList(newValue?.duration_endtime));
    dispatch(
      handleAppointmentData({
        check: 'startTime',
        value: newValue,
      })
    );
    setValue('duration', newValue?.duration_endtime[1]);
    dispatch(
      handleAppointmentData({
        check: 'duration',
        value: newValue?.duration_endtime[1],
      })
    );
  };

  const handleTempPractioner = (newValue) => {
    dispatch(
      GetStaffTimeSlot({
        date: getDateFormate(watch('appointment_date')),
        staff_id: newValue,
      })
    )
      .unwrap()
      .then(({ data: { data } }) => {
        data?.map((item) => {
          if (`${item?.start_time}:00` === newValue?.start_time && item?.status) {
            dispatch(handleStaffDurationList(item?.duration_endtime));
            dispatch(
              handleAppointmentData({
                check: 'startTime',
                value: item,
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'duration',
                value: item?.duration_endtime[1],
              })
            );
          }
        });
      });
  };

  const handleTempApt = (data) => {
    setLoading(true);
    const { age, ageInHijri } = ageCalculator(data?.date_of_birth);
    const body = {
      appointment_id: appointmentData?.appointment_id || randomCode,
      patient_type: data?.patient_type,
      visit_type: data?.visit_type || '',
      appointment_status: data?.appointment_status || appointmentStatusList[0],
      resource: data?.resource || '',
      appointment_date: getDateFormate(new Date(data?.appointment_date || appointmentData?.appointment_date)),
      start_time: data?.start_time?.start_time || appointmentData?.start_time?.start_time,
      duration: data?.duration || appointmentData?.duration,
      end_time: appointmentData?.end_time,
      service_type: data?.service_type,
      appointment_type: data?.appointment_type || appointmentTypeList[0],
      consent_form: data?.consent_form || '',
      reminder_profile: data?.reminder_profile || '',
      staff_id: data?.staff_id?.id || appointmentData?.staff_id?.id,
      sub_specialty_id: data?.sub_specialty_id || appointmentData?.sub_specialty_id,
      patient_information: {
        first_name: data?.first_name,
        last_name: data?.last_name,
        phone: data?.phone,
        email: data?.email || '',
        country_id: data?.country_id?.value,
        gender: data?.gender,
        date_of_birth: getDateFormate(data?.date_of_birth),
        id_type: data?.id_type,
        iqama_id_no: data?.iqama_id_no,
        age: `${age?.years} year, ${age?.months} month, ${age?.days} days. `,
        hijri_date_of_birth: `${ageInHijri?.hijriYear}-${ageInHijri?.hijriMonth}-${ageInHijri?.hijriDay}`,
      },
      request_id: tempAptData?.id,
      charge_consultation: false,
      comment: data?.comment,
    };

    dispatch(CreateAptForTempPatient(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // dispatch(
          //   handleOnlineRequestList({
          //     id: tempAptData?.id,
          //     aptId: data?.data?.id,
          //     status: 'Approved',
          //     type: 'update',
          //   })
          // );
          dispatch(handleAptList({ type: 'addUpdate', newList: data?.data }));
          reset();
          dispatch(
            handleAppointmentData({
              check: 'reset',
            })
          );
          setIsTempPatient(false);
          dispatch(openCreateAppointment(false));
        }
        setLoading(false);
      });
  };

  return (
    <>
      <Grid container spacing={2} sx={box} marginTop component="form" noValidate onSubmit={handleSubmit(handleTempApt)}>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="temp_mrn"
            label={t('Temporary MRN')}
            inputValue={tempMrnCode?.code ? tempMrnCode?.code : 'loading...'}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="first_name"
            label={t('First Name')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="last_name"
            label={t('Last Name')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="gender"
            label={t('Gender')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {genderList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="country_id"
            label={t('Nationality')}
            isRequired={true}
            list={patient_country_list}
            getOptionLabel={(option) => option.label || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="phone"
            label={t('Phone')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiDatePicker
            name="date_of_birth"
            label={t('Date of Birth')}
            isRequired={true}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="id_type"
            label={t('id_type')}
            isRequired={true}
            changeHandler={(_) => setValue('iqama_id_no', '')}
            control={control}
            rules={{
              required: true,
            }}
          >
            {idTypeList?.map((item) => (
              <MenuItem value={item}>{t(item)}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            '.MuiOutlinedInput-input': {
              textTransform: 'uppercase',
            },
          }}
        >
          <MuiTextField
            name="iqama_id_no"
            label={t(watch('id_type'))}
            isRequired={watch('id_type') ? true : false}
            type={watch('id_type') !== 'PassPort' ? 'number' : 'text'}
            inputValue={watch('iqama_id_no')}
            changehandler={(newValue) => handleIqamaId(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('appointment_id')}
            inputValue={appointmentData?.appointment_id || randomCode}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiDatePicker
            name="appointment_date"
            label={t('date')}
            inputFormat="dd-MM-yyyy"
            ispast={true}
            handleChange={(newValue) => handleDate(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="specialty_id"
            label={t('Specialty')}
            isRequired={true}
            changeHandler={(newValue) => handleSubSpeciality(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {aptSpecialitiesList?.map((item) => (
              <MenuItem value={item?.id}>{item?.speciality_name}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="sub_specialty_id"
            label={t('Sub Specialty')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {subspecList?.map((item) => (
              <MenuItem value={item?.id}>{item?.name}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            isRequired={true}
            list={staffList}
            getOptionLabel={(option) =>
              option?.name ||
              // || staffList[0]?.name
              ''
            }
            changehandler={(newValue) => handleTempPractioner(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="appointment_type"
            label={t('appointment_type')}
            isRequired={true}
            placeholder="select appointment type"
            list={appointmentTypeList}
            getOptionLabel={(option) => option || appointmentTypeList[0] || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="appointment_status"
            label={t('appointment_status')}
            isRequired={true}
            list={appointmentStatusList}
            getOptionLabel={(option) => option || appointmentStatusList[0] || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="start_time"
            label={t('Start Time')}
            isRequired={true}
            disableClearable={true}
            list={staffTimeSlotList}
            getOptionLabel={(option) => option?.start_time?.start_time || appointmentData?.start_time?.start_time || ''}
            changehandler={(newValue) => handleStartTime(newValue)}
            getOptionDisabled={(option) => option?.status}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="duration"
            label={t('Duration')}
            isRequired={true}
            list={staffdurationList || []}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || appointmentData?.duration || ''}
            changehandler={(newValue) => {
              dispatch(
                handleAppointmentData({
                  check: 'duration',
                  value: newValue,
                })
              );
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="end_time"
            label={t('End Time')}
            isRequired={true}
            disabled={true}
            inputValue={appointmentData?.end_time}
          />
        </Grid>
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            name="resource"
            label={t('resource')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="service_type"
            label={t('service_type')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {serviceTypeList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            name="consent_form"
            label={t('consent_form')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            name="reminder_profile"
            label={t('reminder_profile')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */}
        <Grid item xs={12} align="right">
          <MuiTextField
            name="comment"
            label={t('Notes')}
            multiline={true}
            rows={2}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="submit" width="6rem" height="2.2rem" text={t(loading ? 'loading...' : 'save')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddTempPatient;

export const idTypeList = ['ID', 'Iqama', 'PassPort', 'Other Id'];
const genderList = ['Male', 'Female'];
const serviceTypeList = ['Consultation', 'Treatment', 'Functional', 'Home care ', 'Yoga', 'Pilates'];

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const box = {
  animation: `${fadeIn} 0.5s ease-in`,
};
