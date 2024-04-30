import { Autocomplete, Box, Checkbox, FormControlLabel, Grid, TextField, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddUpdateBreakTable from './AddUpdateBreakTable';
import { GetClassDocs, GetClassSpeciality } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  handleDays,
  handleDocBreakTimeList,
  handleEditObject,
  handleSlots,
  handleUpdateDocBreakTime,
} from '../config/BreakTimeSlice';
import { AddDocBreakTime, UpdateBreakTime, addUserBreaks, updateUserBreaks } from '../config/BreakTimeApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import moment from 'moment';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import DatePicker from 'react-datepicker';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { CheckBox } from '@mui/icons-material';
import { handleClassDays } from 'src/features/schedules/pages/appointment-classes/config/ApptClassSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const AddUpdateBreakTime = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { docBreakTimeObj } = useSelector((state) => state?.DocBreakTimeSlice);
  const { weekArr, slots, selectedBreakTime, editObject } = useSelector((state) => state?.BreakTimeSlice);
  const { calendarStaffList, calendarSpList } = useSelector((state) => state.ApptCalendarSlice);

  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      speciality_id: [],
      sub_speciality_id: [],
      start_date: new Date(),
      end_date: new Date(),
      staff_id: [],
      break_date: getToday(),
      repeat_event: false,
      days: [],
    },
  });

  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    console.log(docBreakTimeObj);
    if (docBreakTimeObj?.id) {
      setValue('break_date', docBreakTimeObj?.break_date);
      const body = {
        user_id: userData?.id,
        business_unit_id: userData?.default_login_business_unit_id,
      };
      dispatch(GetClassSpeciality(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // speciality list and input
            setSpList(data?.data);
            var findSpObj = data?.data?.find((i) => i?.id === docBreakTimeObj?.speciality_information?.id);
            setValue('speciality_id', findSpObj);
            // sub speciality list and input
            setSubSpList(findSpObj?.sub_specialities);
            var findSubSpObj = findSpObj?.sub_specialities?.find(
              (i) => i?.id === docBreakTimeObj?.sub_speciality_information?.id
            );
            setValue('sub_speciality_id', findSubSpObj);
            // staff input
            const body = {
              sub_speciality_id: findSubSpObj?.id,
              appointment_date: getDateFormate(getToday()),
            };
            dispatch(GetClassDocs(body))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var findDocObj = data?.data?.find((i) => i?.id === docBreakTimeObj?.user_information?.id);
                  setDocList(data?.data);
                  setValue('staff_id', findDocObj);
                  // break time list
                  dispatch(
                    handleDocBreakTimeList({
                      check: 'timeList',
                      doctor: findDocObj,
                    })
                  );
                }
              });

            docBreakTimeObj?.break_time?.map((bItem) => {
              dispatch(
                handleDocBreakTimeList({
                  check: 'add',
                  obj: {
                    ...bItem,
                    start_time: {
                      time: bItem?.start_time?.slice(0, 5),
                      status: false,
                    },
                    end_time: {
                      time: bItem?.end_time?.slice(0, 5),
                      status: false,
                    },
                  },
                })
              );
            });
          }
        });
    }
  }, []);

  const handleGoBack = () => {
    handleReset();
    setIsEdit(false);
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
        }
      });
  };

  const handleAddMore = () => {
    dispatch(
      handleSlots({
        check: 'ADD',
        value: {
          start_time: '00:00 AM',
          end_time: '00:00 PM',
          reason: '',
          color: '#000000',
        },
      })
    );
  };

  const handleSaveBreak = (data) => {
    if (slots.length === 0) {
      return toast.warn('Please enter time slot!');
    }
    if (!data.staff_id || data.staff_id.length === 0 || !data.speciality_id || data.speciality_id.length === 0) {
      return toast.warn('Please fill all fields!');
    }
    if (!data.start_date) {
      return toast.warn('Please enter valid start date!');
    }
    const wekArr = [];
    if (data.repeat_event) {
      let weekFlag = false;
      weekFlag = false;
      for (let index = 0; index < weekArr.length; index++) {
        const { status, day } = weekArr[index];
        if (status) {
          weekFlag = true;
          wekArr.push(day);
        }
      }

      if (!weekFlag) {
        return toast.warn('Please select days!');
      }
      if (!data.end_date) {
        return toast.warn('Please enter valid end date!');
      }
    }

    let staffIds = '';
    data.staff_id.map((v) => {
      staffIds += v.id + ',';
    });
    let spIds = '';
    let subSpArr = [];
    data?.speciality_id.map((v) => {
      spIds += v.id + ',';
      v?.sub_specialities.map((itm) => {
        subSpArr.push(itm.id);
      });
    });

    const break_time = [];
    let error = false;
    for (let i = 0; i < slots.length; i++) {
      const obj = slots[i];

      if (
        obj.end_time.split(' ')[0] &&
        obj.end_time.split(' ')[1] &&
        obj.start_time.split(' ')[0] &&
        obj.start_time.split(' ')[1]
      ) {
        break_time.push({
          start_time: moment(obj.start_time, 'hh:mm A').format('HH:mm'),
          end_time: moment(obj.end_time, 'hh:mm A').format('HH:mm'),
          reason: obj.reason,
          color: obj.color,
        });
        continue;
      } else {
        error = true;
        break;
      }
    }

    if (error) {
      return toast.warn('Please enter valid time slot!');
    }

    const body = {
      staff_id: staffIds,
      speciality_id: spIds,
      sub_speciality_id: subSpArr.join(','),
      break_time: break_time,
      start_date: getDateFormate(data.start_date),
      end_date: getDateFormate(data.end_date),
      days: wekArr,
      repeat_event: data.repeat_event ? 1 : 0,
    };

    dispatch(editObject ? updateUserBreaks({ id: editObject.id, ...body }) : addUserBreaks(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleReset();
        }
      });
  };

  const handleReset = () => {
    reset();

    setIsEdit(false);

    dispatch(handleEditObject(null));
  };

  useEffect(() => {
    dispatch(CalendarStaff())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(
            CalendarSpStaff({
              date: moment().format('DD-MM-YYYY'),
              practitioner_id: data?.data[0]?.id,
              allow_multiple_appointments: data?.data[0]?.allow_multiple_appointments,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                // fetchList();
              }
            });
        }
      });
  }, []);

  useEffect(() => {
    if (editObject) {
      setValue('speciality_id', editObject.speciality_information);
      setValue('sub_speciality_id', editObject.speciality_information);
      setValue('end_date', editObject.end_date);
      setValue('start_date', editObject.start_date);
      setValue('repeat_event', editObject.repeat_event);
      setValue('staff_id', [editObject.staff_information]);
    }
  }, [editObject]);

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleSaveBreak(data))}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
              {editObject?.id ? 'Update Break Time' : 'Add Break Time'}
            </HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={6} md={3}>
          <Autocomplete
            label={t('Practitioner')}
            multiple
            limitTags={1}
            value={watch('staff_id') || ''}
            getOptionLabel={(option) => option.name || ''}
            isOptionEqualToValue={(option, value) => option?.name === value?.name}
            disableClearable={true}
            size="small"
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            onChange={(_, newValue) => {
              setValue('staff_id', newValue);
              // handleFilter({ check: 'staff_id', value: newValue });
              dispatch(
                CalendarSpStaff({
                  date: moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue[newValue.length - 1]?.id,
                  allow_multiple_appointments: newValue[newValue.length - 1]?.allow_multiple_appointments,
                })
              );
            }}
            options={calendarStaffList || []}
            renderInput={(params) => (
              <TextField focused {...params} size="small" label="Practitioner" placeholder="Select Practitioner ..." />
            )}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <Autocomplete
            multiple
            limitTags={1}
            label={t('Speciality')}
            value={watch('speciality_id') || ''}
            getOptionLabel={(option) => option.speciality_name || ''}
            isOptionEqualToValue={(option, value) => option?.speciality_name === value?.speciality_name}
            disableClearable={true}
            size="small"
            onChange={(_, newValue) => {
              setValue('speciality_id', newValue);
              // handleFilter({ check: 'speciality_id', value: newValue });
            }}
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option.speciality_name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            options={calendarSpList.filter((v, i) => i > 0) || []}
            renderInput={(params) => (
              <TextField focused {...params} size="small" label="Speciality" placeholder="Select Speciality ..." />
            )}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <CustomDatePicker label={t('Date')}>
            <DatePicker
              selected={watch('start_date')}
              maxDate={watch('end_date')}
              onChange={(date) => {
                setValue('start_date', date);
              }}
              dateFormat="dd/MM/yyyy"
              placeholderText="DD/MM/YYYY"
            />
          </CustomDatePicker>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox
            name="repeat_event"
            label={t('Repeat Event')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <AddUpdateBreakTable data={selectedBreakTime} docId={watch('staff_id')?.id} control={control} />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="text"
            type="button"
            width="7rem"
            height="2.2rem"
            marginLeft="0px"
            text={t('Add More')}
            startIcon={<AddIcon />}
            onClick={() => handleAddMore()}
          />
        </Grid>

        {watch('repeat_event') && (
          <>
            <Grid item xs={9}>
              {weekArr?.map((item, index) => (
                <MuiCheckBox
                  key={index}
                  // name="create_advance_receipt"
                  label={item?.day}
                  // disabled={viewOnly}
                  value={item?.status}
                  changehandler={(newValue) => {
                    // dispatch(handleClassAvailabilityTable({ check: 'empty' }));
                    dispatch(
                      handleDays({
                        check: 'add',
                        newValue,
                        index,
                      })
                    );
                  }}
                />
              ))}
            </Grid>

            <Grid item xs={6} md={3}>
              <CustomDatePicker label={t('Till Date')}>
                <DatePicker
                  selected={watch('end_date')}
                  minDate={watch('start_date')}
                  onChange={(date) => {
                    setValue('end_date', date);
                  }}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="DD/MM/YYYY"
                />
              </CustomDatePicker>
            </Grid>
          </>
        )}

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => handleReset()} />
          <MuiSubmitBtn variant="contained" type="submit" text={t('Save')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateBreakTime;
// getOptionDisabled={(value) => {
//     if (watch('start_time')) {
//       return value?.status || toSeconds(`${value?.time}`) <= toSeconds(`${watch('start_time')?.time}`);
//     } else {
//       return false;
//     }
//   }}
