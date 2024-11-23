import { Box, Button, Grid, IconButton, InputAdornment, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';

import { PatientApptCheck, StaffRosterBreaks } from '../config/AddUpdateApptApi';
import moment from 'moment';
import { fTime24 } from 'src/utils/formatTime';
import { toast } from 'react-toastify';

import {
  BookAppointment,
  GetPractitionerList,
  GetPractitionerSpecialty,
  PatientCalendarPractitionerRoster,
  UpdateAppointment,
} from '../../config/PatientAptApi';
import {
  handleOpenAptModel,
  handlePractitionerRosterInfo,
  handleSingleAptModelData,
} from '../../config/PatientAptSlice';
import TimeSlotModel from './TimeSlotModel';
import CancelApptModal from './CancelApptModal';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const ApptDetails = ({
  handleSubmit,
  control,
  reset,
  setValue,
  watch,
  setError,
  clearErrors,
  isapptEdit,
  fetchList,
}) => {
  const dispatch = useDispatch();

  const {
    patientData: { business_unit_information },
  } = useSelector((state) => state.PatientAuthSlice);

  const {
    practitionerRosterInfo,
    aptStatusList,
    aptTypeList,
    aptServiceTypeList,
    practitionerList,
    practitionerSpList,
    singleAptModelData,
  } = useSelector((state) => state.PatientAptSlice);

  const viewOnly = false;

  const [btnLoading, setBtnLoading] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const handleApptPractitioner = (newValue) => {
    setBtnLoading(true);
    setValue('staff_id', newValue);
    setValue('start_time', '');
    setValue('end_time', '');
    const dateValue = watch('date');
    const formattedDate =
      dateValue && moment(dateValue).isValid() ? moment(dateValue).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY');
    dispatch(
      GetPractitionerSpecialty({
        business_unit_id: business_unit_information?.id || '',
        date: formattedDate,
        practitioner_id: newValue?.id || '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setValue('speciality_id', data?.data && data?.data.length > 0 && data?.data[0]);
        }
      });
    setBtnLoading(false);
  };

  const handleApptDate = (newValue) => {
    setBtnLoading(true);

    dispatch(
      PatientCalendarPractitionerRoster({
        practitioner_id: watch('staff_id')?.id,
        date: moment(newValue).format('DD-MM-YYYY'),
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
        business_unit_id: business_unit_information?.id || '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('start_time', '');
          setValue('end_time', '');

          dispatch(handlePractitionerRosterInfo(data.roster_info));
        } else {
          toast.warn('something went wrong.');
        }
        setBtnLoading(false);
      });
  };
  const busySlots = [
    ...(practitionerRosterInfo?.class_time || []),
    ...(practitionerRosterInfo?.custom_break || []),
    ...(practitionerRosterInfo?.book_time || []),
    ...(practitionerRosterInfo?.temp_break || []),
  ];

  const filteredBusySlots = singleAptModelData
    ? busySlots.filter(({ id }) => id !== singleAptModelData?.id)
    : busySlots;
  const checkBlockTime = () => {
    var s1 = moment(watch('start_time'), 'h:mm A').clone().add(1, 'minutes');
    var e1 = moment(watch('end_time'), 'h:mm A').clone().subtract(1, 'minutes');
    const startTime = moment(s1, 'HH:mm');
    const endTime = moment(e1, 'HH:mm');

    const isBlock = filteredBusySlots?.find((i) => {
      const sTime = moment(i?.start_time, 'HH:mm');
      const eTime = moment(i?.end_time, 'HH:mm');

      const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
      const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
      const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
      const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);

      return isStart || isEnd || isStart1 || isEnd1;
    });
    return isBlock;
  };

  const isValidTime = (time) =>
    /am|pm/i.test(time) ? moment(time, 'hh:mm A', true).isValid() : moment(time, 'HH:mm:ss', true).isValid();

  const handleAppointment = (data) => {
    if (!data['start_time'] || !data['end_time'] || !isValidTime(data.start_time) || !isValidTime(data.end_time)) {
      return toast.warn('Please select a valid time.');
    }
    if (!data['date']) {
      return toast.warn('Please select a valid Date.');
    }

    const isBlock = checkBlockTime();

    const s1 = moment(fTime24(practitionerRosterInfo?.roster?.start_time), 'h:mm A');
    const e1 = moment(fTime24(practitionerRosterInfo?.roster?.end_time), 'h:mm A');

    const s2 = moment(fTime24(data?.start_time), 'h:mm A');
    const e2 = moment(fTime24(data?.end_time), 'h:mm A');

    if (!practitionerRosterInfo?.roster?.available_status) {
      toast.warn('Practitioner not available.');
    } else if (s2.isBefore(s1) || e1.isBefore(e2)) {
      toast.warn('This time is out of schedule.');
    } else if (isBlock) {
      toast.warn('The slot is not available.');
    } else {
      const obj = {
        business_unit_id: data?.business_unit_id || '',
        staff_id: data?.staff_id?.id || '',
        specialty_id: data?.speciality_id?.id || '',
        sub_specialty_id: data?.speciality_id?.sub_specialities[0]?.id || '',
        appointment_date: data.date ? moment(data.date).format('DD-MM-YYYY') : '',
        visit_type: data?.visit_type || '',
        appointment_type: data?.appointment_type?.id || '',
        appointment_status: data?.appointment_status?.id || '',
        start_time: data.start_time ? moment(data?.start_time, 'hh:mm A').format('HH:mm') : '',
        end_time: data.end_time ? moment(data?.end_time, 'hh:mm A').format('HH:mm') : '',
        duration: data?.duration || '',
        service_type: data?.service_type?.id || '',
        comment: data?.comment || '',

        patient_id: data.patient_id || '',
        patient_mrn: data?.patient_mrn || '',
        patient_type: data?.patient_type || '',
        appointment_id: '', // blank
        appointment_unique_id: 2121,
        telehealth_status: data?.telehealth_status || 'In Person',
      };

      dispatch(
        singleAptModelData ? UpdateAppointment({ id: singleAptModelData?.id || '', ...obj }) : BookAppointment(obj)
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            reset();
            dispatch(handleOpenAptModel(false));

            if (singleAptModelData) {
              dispatch(handleSingleAptModelData(null));
              dispatch(handlePractitionerRosterInfo(null));
            }
            fetchList();
          }
        });
    }
  };

  console.log(watch(),"watch");
  

  useEffect(() => {
    dispatch(GetPractitionerList(business_unit_information?.id || ''))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          if (singleAptModelData) {
            setValue('staff_id', singleAptModelData.staff_id || '');
          } else {
            setValue('staff_id', data?.data && data?.data.length > 0 && data?.data[0]);
          }
          const dateValue = watch('date');
          const formattedDate =
            dateValue && moment(dateValue).isValid()
              ? moment(dateValue).format('DD-MM-YYYY')
              : moment().format('DD-MM-YYYY');

          dispatch(
            GetPractitionerSpecialty({
              business_unit_id: business_unit_information?.id || '',
              date: formattedDate,
              practitioner_id:
                (singleAptModelData
                  ? singleAptModelData?.staff_id?.id
                  : data?.data && data?.data.length > 0 && data?.data[0] && data?.data[0]?.id) || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                if (singleAptModelData) {
                  const obj = {
                    ...singleAptModelData.speciality_information,
                    sub_specialities: [singleAptModelData.sub_specialty_id],
                  };
                  setValue('speciality_id', obj);
                  dispatch(handlePractitionerRosterInfo(data.roster_info));
                } else {
                  setValue('speciality_id', data?.data && data?.data.length > 0 && data?.data[0]);
                }
              }
            });
        }
      });
  }, []);

  const formatTime = (time) => {
    if (/am|pm/i.test(time)) {
      return time;
    }

    const formattedTime = moment(time, 'HH:mm:ss');
    return formattedTime.isValid() ? formattedTime.format('hh:mm A') : '-';
  };

  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="patient_type"
              label={t('patient_type')}
              disableClearable={true}
              isRequired={true}
              list={pTypeList}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option}
              // changehandler={(newValue) => handleTypeOfPatient(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="staff_id"
              label={t('practitioner')}
              disableClearable={true}
              isRequired={true}
              disabled={viewOnly}
              list={practitionerList || []}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              changehandler={(newValue) => handleApptPractitioner(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('speciality')}
              isRequired={true}
              disabled={viewOnly}
              disableClearable={true}
              list={practitionerSpList || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomDatePicker
              label={t('date')}
              name="date"
              selected={singleAptModelData ? watch('date') : new Date()}
              disabled={viewOnly}
              readonly={viewOnly}
              onChange={(date) => {
                setValue('date', date);
                handleApptDate(date);
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="visit_type"
              label={t('visit_type')}
              disabled={viewOnly}
              disableClearable={true}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option === value}
              list={visitTypeList}
              getOptionLabel={(option) => option}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="appointment_type"
              label={t('appointment_type')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              list={aptTypeList || []}
              getOptionLabel={(option) => option?.name || ''}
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
              disableClearable={true}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              list={aptStatusList || []}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
            <TextField
              label={t('time')}
              size="small"
              fullWidth
              focused
              variant="outlined"
              value={`${formatTime(watch('start_time'))} - ${formatTime(watch('end_time'))}`}
              disabled
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton color="primary" onClick={() => setOpen(true)}>
                      <AddIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {open && (
              <TimeSlotModel
                open={open}
                setOpen={setOpen}
                startTime={practitionerRosterInfo?.roster?.start_time || '00:00:00'}
                endTime={practitionerRosterInfo?.roster?.end_time || '23:00:00'}
                selectedStartTime={watch('start_time')}
                selectedEndTime={watch('end_time')}
                onSave={(startT, endT) => {
                  setValue('start_time', startT);
                  setValue('end_time', endT);
                }}
                onReset={() => {
                  setValue('start_time', '');
                  setValue('end_time', '');
                }}
                busySlots={filteredBusySlots}
              />
            )}
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="service_type"
              label={t('service_type')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              list={aptServiceTypeList || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="telehealth_status"
              label={"Tele-Health"}
              disabled={viewOnly}
              disableClearable={true}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option === value}
              list={teleHealthList}
              getOptionLabel={(option) => option}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="comment"
              label={t('notes')}
              multiline={true}
              disabled={viewOnly}
              rows={2}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            {singleAptModelData && (
              <Button
                variant="outlined"
                disabled={btnLoading}
                type="button"
                color="error"
                onClick={() => setCancelOpen(true)}
                sx={{
                  width: '6rem',
                  height: '2.2rem',
                }}
              >
                {t('cancel')}
              </Button>
            )}
            <Button
              variant="contained"
              disabled={btnLoading}
              type="submit"
              sx={{
                width: '6rem',
                height: '2.2rem',
                marginLeft: '0.3125rem',
              }}
            >
              {t('save')}
            </Button>
          </Grid>
        </Grid>
      </Box>

      {cancelOpen && (
        <CancelApptModal
          open={cancelOpen}
          fetchList={fetchList}
          close={() => {
            setCancelOpen(false);
          }}
        />
      )}
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash', 'Insurance', , 'Credit'];

const visitTypeList = ['Standard', 'Followup'];

const detailStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  marginTop: '1.5rem',
  '.section1': {
    width: {
      sx: '100%',
      md: '80%',
    },
  },
  '.ddStyle': {
    mx: '1rem',
    my: '0px',
    marginTop: '-24px',
    marginBottom: '-24px',
  },
  '.section2': {
    width: {
      sx: '100%',
      md: '15%',
    },
    '.MuiFormControlLabel-root': {
      marginRight: '0px',
    },
  },
  '.footerBtnStyle': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'end',
    marginTop: '2rem !important',
    marginBottom: '2rem !important',
    width: '100%',
  },
};

const teleHealthList = ['In Person', 'Audio', 'Video'];