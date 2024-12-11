import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { HeadTitle, TitleWrapper, backIconStyle, insuranceStyle } from 'src/services/shared/sharedStyle';
import { customInput } from 'src/features/comapny-profile/profile.style';
import { getDateFormate } from 'src/constants/helper';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { toast } from 'react-toastify';
import {
  AddClinicalTime,
  GetClinicalTime,
  // SingleClinicalTime,
  UpdateClinicalTime,
} from '../../../config/BusinessUnitApi';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useEffect } from 'react';
// import { FilterDateRangeList } from '../../../config/BusinessUnitSlice';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

function getDates(start, end) {
  const dateArray = [];

  while (start <= end) {
    dateArray.push(new Date(start));
    start.setDate(start.getDate() + 1);
  }
  return dateArray;
}

const AddUpdateCalendar = ({ setFormShow, actionId, setActionId }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleBusinessUnitData, clinicTimingList, dateRangeList } = useSelector(
    (state) => state.BusinessUnitProfileSlice
  );
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      minutes_per_row: 15,
      default_view_calendar: 'Today',
      description: '',
    },
  });

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [start_date, setStart_date] = useState(null);
  // const [startMax, setStartMax] = useState();
  // const [startMin, setStartMin] = useState();
  const [end_date, setEnd_date] = useState(null);
  // const [endMax, setEndMax] = useState('');
  // const [endMin, setEndMin] = useState('');

  const [start_time, setStart_time] = useState('');
  const [end_time, setEnd_time] = useState('');
  const [special_timing, setSpecial_timing] = useState(false);
  const fixedOptions = ['15', '30', '45', '60'];
  const [durationValue, setDurationValue] = useState([]);
  const [branchList, setBranchList] = useState([]);

  var disabldd = [];

  const DateFunc = (list) => {
    list?.map((item) => {
      const startDate = new Date(item?.start_date);
      const endDate = new Date(item?.end_date);
      const isEqual =
        actionId?.id && item?.start_date === actionId?.start_date && item?.end_date === actionId?.end_date;

      const result = isEqual ? [] : getDates(startDate, endDate);
      result?.map((i) => {
        disabldd.push(i);
      });
    });
  };

  DateFunc(clinicTimingList?.clinic_timing);

  useEffect(() => {
    setBranchList(logedinBusinessunitList);
  }, [logedinBusinessunitList]);

  useEffect(() => {
    if (actionId?.id) {
      setValue('minutes_per_row', clinicTimingList?.minutes_per_row);
      setValue('default_view_calendar', clinicTimingList?.default_view_calendar);
      setValue('description', actionId?.description);
      setStart_date(actionId?.start_date);
      setEnd_date(actionId?.end_date);
      setStart_time(actionId?.start_time);
      setEnd_time(actionId?.end_time);
      setSpecial_timing(actionId?.special_timing || false);
      setSelectedBranches([logedinBusinessunitList[0]]);
      setDurationValue(actionId?.duration?.split(','));
    } else {
      setDurationValue([...fixedOptions]);
    }
  }, []);

  const handleStartDate = (newValue) => {
    setStart_date(newValue);
    if (!end_date) {
      setEnd_date(newValue);
    }
  };

  const handleEndDate = (newValue) => {
    setEnd_date(newValue);
  };

  const handleCanlenderSubmit = (data) => {
    const numberArray = durationValue.sort((a, b) => a - b).toString();
    if (
      data?.minutes_per_row !== '' &&
      data?.default_view_calendar !== '' &&
      data?.description !== '' &&
      start_date &&
      end_date &&
      start_time !== '' &&
      end_time !== ''
    ) {
      const calenderObj = {
        business_unit_id: id,
        minutes_per_row: data?.minutes_per_row,
        default_view_calendar: data?.default_view_calendar,
        description: data?.description,
        start_date: getDateFormate(new Date(start_date)),
        end_date: getDateFormate(new Date(end_date)),
        start_time,
        end_time,
        special_timing,
        duration: numberArray,
      };
      if (actionId?.id) {
        dispatch(
          UpdateClinicalTime({
            id: actionId?.id,
            calenderObj,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(GetClinicalTime(singleBusinessUnitData?.id));
              handleReset();
            }
          });
      } else {
        dispatch(AddClinicalTime(calenderObj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(GetClinicalTime(singleBusinessUnitData?.id));
              handleReset();
            }
          });
      }
    } else {
      toast.warn('please fill all fields');
    }
  };

  const shouldDisableStartDate = (date) => {
    // Check if the date is in the array of disabledDates
    if (date) {
      var newone = disabldd.some(
        (disabledDate) =>
          date.getDate() === new Date(disabledDate).getDate() &&
          date.getMonth() === new Date(disabledDate).getMonth() &&
          date.getFullYear() === new Date(disabledDate).getFullYear()
      );
      return newone;
    }
  };

  const handleReset = () => {
    setValue('minutes_per_row', 15);
    setValue('default_view_calendar', 'Today');
    setValue('description', '');
    setStart_date(null);
    setEnd_date(null);
    setStart_time('');
    setEnd_time('');
    setSpecial_timing(false);
    setFormShow(false);
    setActionId(null);
  };

  const handleGoBack = () => {
    handleReset();
  };

  return (
    <>
      <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleCanlenderSubmit)}>
        <Grid item xs={12}>
          <TitleWrapper>
            <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
              {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
            </Typography>
            <HeadTitle>{actionId?.id ? t('Update Calendar') : t('Add Calendar')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <MuiTextField
            name="minutes_per_row"
            isRequired={true}
            type="number"
            placeholder="Enter Multiples of 5"
            label={t('Minutes Per Row')}
            handleBlur={(value) => {
              if (value % 5 === 0) {
                setValue('minutes_per_row', value);
              } else {
                setValue('minutes_per_row', '');
                toast.warn('Value Should be Multiple of 5');
              }
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <MuiSelect
            name="default_view_calendar"
            isRequired={true}
            label={t('Default View Calendar')}
            control={control}
            rules={{
              required: true,
            }}
          >
            {defaultViewCalender.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t('Timings')}</HeadTitle>
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            disabled={actionId?.id}
            options={branchList || []}
            disableCloseOnSelect={true}
            value={selectedBranches || []}
            onChange={(_, newValue) => setSelectedBranches(newValue)}
            getOptionLabel={(option) => option?.name || ''}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.slice(0, 1)?.map((option, index) => (
                <>
                  <Chip {...getTagProps({ index })} label={option.name} />
                  {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                </>
              ))
            }
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            renderInput={(params) => (
              <TextField focused {...params} label={t('Branch')} placeholder="Select multiple.." />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3} xl={2}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t('start_date')}
              name="start_date"
              inputFormat="dd-MM-yyyy"
              views={['year', 'month', 'day']}
              maxDate={end_date}
              // minDate={end_date}
              value={start_date}
              onChange={(newValue) => handleStartDate(newValue)}
              renderInput={(params) => <TextField sx={customInput} fullWidth size="small" focused {...params} />}
              shouldDisableDate={shouldDisableStartDate}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t('end_date')}
              name="end_date"
              // disablePast
              inputFormat="dd-MM-yyyy"
              views={['year', 'month', 'day']}
              disabled={start_date ? false : true}
              // maxDate={endMax}
              minDate={start_date}
              value={end_date}
              onChange={(newValue) => handleEndDate(newValue)}
              renderInput={(params) => <TextField sx={customInput} fullWidth size="small" focused {...params} />}
              shouldDisableDate={shouldDisableStartDate}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <TextField
            fullWidth
            type="time"
            focused
            label={t('Start Time')}
            variant="outlined"
            size="small"
            sx={customInput}
            name="start_time"
            value={start_time}
            onChange={(e) => {
              const { value } = e.target;
              if ((!special_timing && value <= end_time) || end_time === '') {
                setStart_time(value);
              } else if (special_timing) {
                setStart_time(value);
              }
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <TextField
            focused
            fullWidth
            type="time"
            sx={customInput}
            label={t('End Time')}
            variant="outlined"
            size="small"
            name="end_time"
            value={end_time}
            onChange={(e) => {
              const { value } = e.target;
              // if ((!special_timing && value >= start_time) || start_time === '') {
              if (!special_timing) {
                setEnd_time(value);
              } else if (special_timing) {
                setEnd_time(value);
              }
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <Autocomplete
            fullWidth
            multiple
            height="auto"
            disableClearable
            sx={customValueStyle}
            name="duration"
            id="tags-filled"
            size="sm"
            defaultValue={durationValue || []}
            options={[]}
            value={durationValue || []}
            onChange={(event, newValue) => {
              setDurationValue(newValue);
              if (event.key === 'Enter') {
                const newArr = newValue?.filter((i) => i % 5 === 0);
                setDurationValue(newArr);
              }
            }}
            freeSolo
            renderTags={(tagValue, getTagProps) =>
              tagValue
                ?.filter((i) => i % 5 === 0)
                ?.map((option, index) => <Chip {...getTagProps({ index })} label={option} />)
            }
            renderInput={(params) => (
              <TextField
                {...params}
                focused
                sx={customInput}
                height
                size="small"
                variant="outlined"
                label="Duration"
                placeholder="Enter Multiples of 5"
              />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="description"
            label={t('Description')}
            isRequired={true}
            multiline={true}
            rows={3}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} display="flex" justifyContent="right">
          <MuiSubmitBtn variant="outlined" type="button" text={t('Cancel')} onClick={() => handleReset()} />
          <MuiSubmitBtn variant="contained" text={actionId?.id ? 'update' : 'Add'} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateCalendar;

const defaultViewCalender = ['Today', 'Two Days', 'Five Days', 'One Week'];

export const customValueStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
  '.MuiInputBase-sizeSmall': {
    height: '100% !important',
    padding: '5px',
  },
};
// const customDayRenderer = (date, selectedDates, pickersDayProps) => {
//   const stringifiedDate = getDateFormate(new Date(date));
//   console.log(dateRangeList, stringifiedDate);
//   if (actionId?.id) {
//     if (dateRangeList.includes(stringifiedDate)) {
//       return <PickersDay {...pickersDayProps} disabled />;
//     }
//     return <PickersDay {...pickersDayProps} />;
//   } else {
//     if (dateRangeList.includes(stringifiedDate)) {
//       return <PickersDay {...pickersDayProps} disabled />;
//     }
//     return <PickersDay {...pickersDayProps} />;
//   }
// };

// dispatch(SingleClinicalTime(actionId?.id))
//   .unwrap()
//   .then(({ data }) => {
//     if (data?.success) {
//       console.log(data?.data);

//       setValue('minutes_per_row', data?.data?.minutes_per_row);
//       setValue('default_view_calendar', data?.data?.default_view_calendar);
//       setValue('description', data?.data?.description);
//       setStart_date(data?.data?.start_date);
//       setEnd_date(data?.data?.end_date);
//       setStart_time(data?.data?.start_time);
//       setEnd_time(data?.data?.end_time);
//       setSpecial_timing(data?.data?.special_timing || false);
//     }
//   });

// setEndMin(new Date(newValue).setDate(new Date(newValue).getDate() + 1));

// clinicTimingList?.clinic_timing?.map((item) => {
//   if (new Date(item?.start_date) > new Date(newValue)) {
//     setEndMax(new Date(item?.start_date).setDate(new Date(item?.start_date).getDate() - 1));
//   } else {
//     setEndMax(new Date(item?.start_date).setDate(new Date(item?.start_date).getDate() + 10000));
//   }
// });
