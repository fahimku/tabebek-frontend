import { Autocomplete, Box, Button, Checkbox, FormControlLabel, Grid, TextField, Typography } from '@mui/material';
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
import { getToday } from 'src/constants/helper';
import {
  createRecurringBreak,
  handleBreakRecurring,
  handleDays,
  handleEditObject,
  handleSlots,
} from '../config/BreakTimeSlice';
import { GetBreakSp, UserBookTime, addUserBreaks, updateUserBreaks } from '../config/BreakTimeApi';
import moment from 'moment';
import { CalendarApptsDayView, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import DatePicker from 'react-datepicker';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { fTime24 } from 'src/utils/formatTime';
import BreakRecurringTable from '../break-recurring/BreakRecurringTable';
import ApptsBookedModal from '../break-recurring/ApptsBookedModal';
import { GetApptStaffSp, StaffRosterBreaks } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { handleStaffRosterBreak } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const checkBreakTime = (start, end, breakDate, apptArr) => {
  var s1 = moment(start, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(end, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');

  const isBlock = apptArr?.find((i) => {
    var date1 = moment(breakDate).format('YYYY-MM-DD');
    var date2 = moment(i?.appointment_date).format('YYYY-MM-DD');
    const sTime = moment(i?.start_time, 'HH:mm');
    const eTime = moment(i?.end_time, 'HH:mm');
    const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
    const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
    const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
    const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
    const compDate = date1 === date2;
    return (isStart || isEnd || isStart1 || isEnd1) && compDate;
  });
  return isBlock;
};

const AddUpdateBreakTime = ({ setIsEdit }) => {
  const dispatch = useDispatch();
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
      speciality_id: '',
      sub_speciality_id: [],
      start_date: new Date(),
      end_date: new Date(),
      staff_id: [],
      break_date: getToday(),
      repeat_event: false,
      days: [],
    },
  });
  const { weekArr, slots, selectedBreakTime, singleBreakData, breakSpList, recurringBreakData } = useSelector(
    (state) => state?.BreakTimeSlice
  );
  const { calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);

  // console.log({ recurringBreakData });

  const [show, setShow] = useState(false);
  const [ApptSlotData, setApptSlotData] = useState([]);
  const [avaliblityBreakTime, setAvailabiltyBreakTime] = useState(false)
  const [data, setData] = useState([])

  useEffect(() => {
    if (singleBreakData?.id) {
      var arr = singleBreakData.speciality_information;
      setValue('speciality_id', arr?.length === 1 ? arr[0] : singleBreakData.speciality_information[0]);
      setValue('end_date', singleBreakData.end_date);
      setValue('start_date', singleBreakData.start_date);
      setValue('repeat_event', singleBreakData.repeat_event);
      setValue('staff_id', singleBreakData.staff_information);
      changeBreakTime();



    }
  }, [singleBreakData]);

  console.log({ slots })

  const handleOpenStaff = () => {
    if (calendarStaffList?.length === 0) {
      dispatch(CalendarStaff())
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(
              GetBreakSp({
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
    }
  };

  const handleStaffChange = (newValue) => {
    dispatch(
      GetBreakSp({
        date: moment(watch('start_date')).format('DD-MM-YYYY'),
        practitioner_id: newValue?.id,
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('speciality_id', {
            id: -1,
            speciality_name: 'All',
          });
        }
      });
  };

  const handleStartDate = (date) => {
    setValue('start_date', date);
    const isSingleDay = moment(date).isSame(moment(watch('end_date')));

    if (isSingleDay) {
      // Force include the selected date's day
      const startDay = moment(date).format('dddd');
      const updatedDays = weekArr.map(day => ({
        ...day,
        status: day.day === startDay
      }));
      dispatch(handleDays({ check: 'updateAll', daysArr: updatedDays }));
      handleRepeatBreakAvailability(updatedDays, date);
    } else {
      const eDate = moment(watch('end_date'));
      if (moment(date).isAfter(eDate)) {
        setValue('end_date', date);
      }
      handleRepeatBreakAvailability(weekArr, watch('end_date'));
    }
  };

  const handleAddMore = () => {
    dispatch(
      handleSlots({
        check: 'ADD',
        value: {
          start_time: '00:00 AM',
          end_time: '00:15 AM',
          duration: 15,
          reason: '',
          color: '#000',
        },
      })
    );

    // Get current end date or use today's date
    const endDate = watch("end_date") || new Date();
    const dayName = moment(endDate).format('dddd');

    // Find and select the corresponding day in weekArr
    const dayIndex = weekArr.findIndex(dayObj => dayObj.day === dayName);


    setAvailabiltyBreakTime(true);
    handleTillDate(endDate);
    // handleBreakDays(dayName, dayIndex)
    changeBreakTime();
  };

  const changeBreakTime = () => {
    const endDate = watch("repeat_event") ? watch("end_date") : watch("start_date") || new Date();
    const dayName = moment(endDate).format('dddd');

    // Find and select the corresponding day in weekArr
    const dayIndex = weekArr.findIndex(dayObj => dayObj.day === dayName);


    setAvailabiltyBreakTime(true);
    handleTillDate(endDate);
    // handleBreakDays(dayName, dayIndex)
    const findObj = weekArr[dayIndex];
    Object.freeze(findObj);
    var fObj = { ...findObj };
    fObj.status = dayName;
    var arr = [...weekArr];
    arr[dayIndex] = fObj;
    handleRepeatBreakAvailability(arr, watch('end_date'));
  }

  const mergeUniqueBreakDates = (existing = [], newData = []) => {
    const dateMap = new Map();

    // Add existing day_event items first
    existing.forEach(item => {
      const dateKey = moment(item.break_date).format('YYYY-MM-DD');
      dateMap.set(dateKey, {
        ...item,
        break_date: moment(item.break_date).toDate(),
      });
    });

    // Override with new recurring data
    newData.forEach(item => {
      const dateKey = moment(item.break_date).format('YYYY-MM-DD');
      dateMap.set(dateKey, {
        ...item,
        break_date: moment(item.break_date).toDate(),
      });
    });

    return Array.from(dateMap.values());
  };

  const handleBreakDays = (newValue, index) => {
    dispatch(handleDays({ check: 'add', newValue, index }));

    // Get current state
    const updatedDays = weekArr.map((day, i) =>
      i === index ? { ...day, status: newValue } : day
    );

    // Always include start date's day
    const startDay = moment(watch('start_date')).format('dddd');
    const finalDays = updatedDays.map(day =>
      day.day === startDay ? { ...day, status: true } : day
    );

    handleRepeatBreakAvailability(finalDays, watch('end_date'));
  };

  const handleRepeatBreakAvailability = (daysArr, endDate) => {
    const startDay = moment(watch('start_date')).format('dddd');

    // Force include start date's day and merge with user selections
    const updatedDaysArr = daysArr.map(day => ({
      ...day,
      status: day.day === startDay ? true : day.status
    }));

    // Check if only the start day is selected
    const selectedDays = updatedDaysArr.filter(day => day.status);
    const isOnlyStartDaySelected = selectedDays.length === 1 &&
      selectedDays[0].day === startDay;

    console.log({ isOnlyStartDaySelected })
    console.log({ daysArr: !weekArr?.some(day => day?.status === true) });
    console.log({ weekArr });


    dispatch(handleBreakRecurring({
      check: 'RECURRTABLE',
      startDate: watch('start_date'),
      endDate: isOnlyStartDaySelected ? watch("start_date") : watch("end_date"),
      daysArr: updatedDaysArr,
    }));
  };


  const handleDefaultDaySelection = () => {
    const targetDate = watch('start_date')

    const dayName = moment(targetDate).format('dddd');

    return weekArr.map(day => ({
      ...day,
      status: day.day === dayName ? true : day.status
    }));
  };

  const handleTillDate = (date) => {
    setValue('end_date', date);
    const isSingleDay = moment(watch('start_date')).isSame(moment(date));

    if (isSingleDay) {
      // Force include the selected date's day
      const startDay = moment(watch('start_date')).format('dddd');
      const updatedDays = weekArr.map(day => ({
        ...day,
        status: day.day === startDay
      }));
      handleRepeatBreakAvailability(updatedDays, date);
    } else {
      handleRepeatBreakAvailability(weekArr, date);
    }
  };

  const handleBreakRecurrArr = (arr, apptData) => {
    var newArr = [];
    var blockArr = [];
    arr?.map((i) => {
      var innerArr = i?.date_break_time?.map((j) => {
        const getBlock = checkBreakTime(j?.start_time, j?.end_time, i?.break_date, apptData);

        if (getBlock?.id) {
          blockArr.push({
            ...j,
            break_date: i?.break_date,
          });
        }
        return {
          ...j,
          duration: j?.duration,
          start_time: fTime24(j?.start_time),
          end_time: fTime24(j?.end_time),
        };
      });



      newArr.push({
        ...i,
        break_date: moment(i?.break_date).format('DD-MM-YYYY'),
        date_break_time: innerArr,
      });
    });



    return { newArr, blockArr };
  };

  console.log({ selectedBreakTime })

  const handleSaveBreak = (data) => {
    if (slots.length === 0) {
      return toast.warn('Please enter time slot!');
    }
    if (!data?.staff_id?.id || !data?.speciality_id) {
      return toast.warn('Please fill all fields!');
    }
    if (!data?.start_date) {
      return toast.warn('Please enter valid start date!');
    }
    if (slots.some(item => !item.reason || item.reason.trim() === "")) {
      return toast.warn("Please, enter a reason for all time slots!");
    }
    const wekArr = [];
    if (data?.repeat_event) {
      let weekFlag = false;
      weekFlag = false;
      for (let index = 0; index < weekArr.length; index++) {
        const { status, day } = weekArr[index];
        if (status) {
          weekFlag = true;
          wekArr.push(day);
        }
      }

      // if (!weekFlag) {
      //   return toast.warn('Please select days!');
      // }
      if (!data.end_date) {
        return toast.warn('Please enter valid end date!');
      }
    }

    let spIds = [];
    let subSpArr = [];
    if (data?.speciality_id?.id === -1) {
      breakSpList
        ?.filter((_, i) => i > 0)
        .map((v) => {
          spIds.push(v.id);
          v?.sub_specialities.map((itm) => {
            subSpArr.push(itm.id);
          });
        });
    } else {
      spIds.push(data?.speciality_id?.id);
      data?.speciality_id?.sub_specialities?.map((itm) => {
        subSpArr.push(itm?.id);
      });
    }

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
          duration: obj?.duration,
          start_time: fTime24(obj.start_time),
          end_time: fTime24(obj.end_time),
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
    var spDays = null;
    var sDate = data?.start_date;
    var eDate = data?.end_date;
    var staffId = data?.staff_id?.id;
    var repeatEvent = data?.repeat_event;

    dispatch(
      UserBookTime({
        user_id: staffId,
        sub_speciality_id: subSpArr?.toString(),
        start_date: moment(sDate).format('DD-MM-YYYY'),
        end_date: moment(eDate).format('DD-MM-YYYY'),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var apptData = data?.data;
          if (moment(sDate).isSame(moment(eDate))) {
            const newWeekArr = [
              {
                status: true,
                day: moment(sDate).format('dddd'),
              },
            ];
            var newArr = createRecurringBreak(sDate, eDate, newWeekArr, slots);
            spDays = handleBreakRecurrArr(newArr, apptData);
            // console.log(spDays, 'spDays');
          } else {
            spDays = handleBreakRecurrArr(recurringBreakData, apptData);
          }
          if (spDays?.blockArr?.length > 0) {
            setApptSlotData(spDays?.blockArr);
            setShow(true);
          } else {
            setApptSlotData([]);

            const body = {
              id: singleBreakData?.id,
              obj: {
                staff_id: staffId,
                speciality_id: spIds?.toString(),
                sub_speciality_id: subSpArr?.toString(),
                break_time: break_time,
                start_date: moment(sDate).format('DD-MM-YYYY'),
                end_date: repeatEvent ? moment(eDate).format('DD-MM-YYYY') : moment(sDate).format('DD-MM-YYYY'),
                days: wekArr?.length > 0 ? wekArr : [moment(sDate).format('dddd')],
                repeat_event: repeatEvent ? 1 : 0,
                day_event: spDays?.newArr || [],
              },
            };

            dispatch(singleBreakData?.id ? updateUserBreaks(body) : addUserBreaks(body?.obj))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  handleGoBack()
                }
              });
          }
        }
      });
  };

  const handleReset = () => {
    reset();
    setIsEdit(false);
    dispatch(handleEditObject(null));
  };

  const handleGoBack = () => {
    handleReset();
    setIsEdit(false);
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop="0px"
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
              {singleBreakData?.id ? 'Update Break Time' : 'Add Break Time'}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="staff_id"
            label={t('practitioner')}
            disableClearable={true}
            isRequired={false}
            list={calendarStaffList}
            getOptionLabel={(option) => option?.name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            changehandler={(newValue) => handleStaffChange(newValue)}
            onOpen={() => handleOpenStaff()}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            isRequired={false}
            list={breakSpList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <CustomDatePicker
            label={t('Date')}
            selected={watch('start_date')}
            onChange={(date) => handleStartDate(date)}
          />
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
          <AddUpdateBreakTable data={selectedBreakTime} docId={watch('staff_id')?.id} control={control} changeBreakTime={changeBreakTime} />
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

        {(watch('repeat_event')) && (
          <>
            <Grid item xs={9}>
              {weekArr?.map((item, index) => (
                <MuiCheckBox
                  key={index}
                  // name="create_advance_receipt"
                  label={item?.day}
                  // disabled={viewOnly}
                  value={item?.status}
                  changehandler={(newValue) => handleBreakDays(newValue, index)}
                />
              ))}
            </Grid>

            <Grid item xs={6} md={3}>
              <CustomDatePicker
                label={t('Till Date')}
                selected={watch('end_date')}
                minDate={watch('start_date')}
                onChange={(date) => handleTillDate(date)}
              />
            </Grid>
            {recurringBreakData?.length > 0 && (
              <Grid item xs={12}>
                <BreakRecurringTable tableData={recurringBreakData} />
              </Grid>
            )}
          </>
        )}

        <Grid item xs={12} textAlign="right" marginTop={1}>
          <Button
            variant="outlined"
            color="error"
            type="button"
            width="6rem"
            height="2.2rem"
            onClick={() => handleReset()}
          >
            Cancel
          </Button>
          <MuiSubmitBtn type="submit" width="6rem" height="2.2rem" text="Save" />
        </Grid>
      </Grid>
      {show && <ApptsBookedModal open={show} close={() => setShow(false)} tableData={ApptSlotData} />}
    </>
  );
};

export default AddUpdateBreakTime;

// useEffect(() => {
//   if (fetchRef.current) return;
//   fetchRef.current = true;
//   if (docBreakTimeObj?.id) {
//     setValue('break_date', docBreakTimeObj?.break_date);
//     const body = {
//       user_id: userData?.id,
//
//     };
//     dispatch(GetClassSpeciality(body))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           // speciality list and input
//           setSpList(data?.data);
//           var findSpObj = data?.data?.find((i) => i?.id === docBreakTimeObj?.speciality_information?.id);
//           setValue('speciality_id', findSpObj);
//           // sub speciality list and input
//           setSubSpList(findSpObj?.sub_specialities);
//           var findSubSpObj = findSpObj?.sub_specialities?.find(
//             (i) => i?.id === docBreakTimeObj?.sub_speciality_information?.id
//           );
//           setValue('sub_speciality_id', findSubSpObj);
//           // staff input
//           const body = {
//             sub_speciality_id: findSubSpObj?.id,
//             appointment_date: getDateFormate(getToday()),
//           };
//           dispatch(GetClassDocs(body))
//             .unwrap()
//             .then(({ data }) => {
//               if (data?.success) {
//                 var findDocObj = data?.data?.find((i) => i?.id === docBreakTimeObj?.user_information?.id);
//                 setDocList(data?.data);
//                 setValue('staff_id', findDocObj);
//                 // break time list
//                 dispatch(
//                   handleDocBreakTimeList({
//                     check: 'timeList',
//                     doctor: findDocObj,
//                   })
//                 );
//               }
//             });

//           docBreakTimeObj?.break_time?.map((bItem) => {
//             dispatch(
//               handleDocBreakTimeList({
//                 check: 'add',
//                 obj: {
//                   ...bItem,
//                   start_time: {
//                     time: bItem?.start_time?.slice(0, 5),
//                     status: false,
//                   },
//                   end_time: {
//                     time: bItem?.end_time?.slice(0, 5),
//                     status: false,
//                   },
//                 },
//               })
//             );
//           });
//         }
//       });
//   }
// }, []);
