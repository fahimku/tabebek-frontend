import { Grid } from '@mui/material';
import React from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useSelector } from 'react-redux';
import ApptClassAvailabilityTable from './ApptClassAvailabilityTable';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handleClassAvailabilityTable, handleClassDays } from '../../config/ApptClassSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import { fTime24 } from 'src/utils/formatTime';
import { GetClassRecurring } from '../../config/ApptClassApi';
import { getDaysArray } from '..';
import { toast } from 'react-toastify';

const ApptClassAvailability = ({ watch, control, viewOnly, setValue }) => {
  const dispatch = useDispatch();
  const { weekArr, availabilityClassList, classRcrrPrevList } = useSelector((state) => state?.ApptClassSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;
  // console.log(classRcrrPrevList);

  const handleCheckAvailability = (dArr) => {
    if (!watch('staff_id')?.id) toast.warn('Practitioner should not be empty.');
    else if (!watch('start_date')) toast.warn('Date should not be empty.');
    else if (!watch('end_date')) toast.warn('Till date should not be empty.');
    else {
      var arr = [];
      dArr?.map((item) => {
        if (item?.status) arr.push(item?.day);
      });
      var dayArr = getDaysArray(watch('start_date'), watch('end_date'), arr);
      if (arr?.length <= 0) return toast.warn('Please select days.');
      const body = {
        business_unit_id: logedBuID,
        session_per_day: 1,
        session_interval: 'Day',
        daysValues: arr,
        start_date: moment(watch('start_date')).format('DD-MM-YYYY'),
        end_date: moment(watch('end_date') || new Date()).format('DD-MM-YYYY'),
        quantity: dayArr?.length, // all week days sum like sun 2 then mon 2 ... 2+2 = 4
        no_of_session: 1,
        start_time: fTime24(watch('start_time')),
        duration: watch('duration') || '',
        staff_id: watch('staff_id')?.id,
      };
      // console.log(body);
      dispatch(GetClassRecurring(body))
        .unwrap()
        .then((response) => {
          const recrrNew = [];
          if (classRcrrPrevList?.length > 0) {
            response?.data?.data?.map((item) => {
              const findItem = classRcrrPrevList?.find((i) => moment(i?.appointment_date).isSame(item?.date));
              if (!findItem?.id) {
                recrrNew.push(item);
              }
            });
          }
          var newValueeee = recrrNew?.length > 0 ? recrrNew : response?.data?.data;
          const mixList = [...classRcrrPrevList, ...newValueeee];
          // console.log({ recrrNew, classRcrrPrevList, mixList });

          dispatch(
            handleClassAvailabilityTable({
              check: 'newList',
              newValue: mixList,
              startTime: watch('start_time'),
              endTime: watch('end_time'),
              duration: watch('duration') || '',
            })
          );
        });
    }
  };

  const handleWeekDays = (newValue, index) => {
    const findObj = weekArr[index];
    Object.freeze(findObj);
    var fObj = { ...findObj };
    fObj.status = newValue;
    var arr = [...weekArr];
    arr[index] = fObj;
    dispatch(
      handleClassDays({
        check: 'add',
        newValue,
        index,
      })
    );

    handleCheckAvailability(arr);
  };

  const handleEndDate = (date) => {
    setValue('end_date', date);
    handleCheckAvailability(weekArr);
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0}>
        <Grid
          item
          xs={12}
          md={9}
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {weekArr?.map((item, index) => (
            <MuiCheckBox
              key={index}
              // name="create_advance_receipt"
              label={item?.day}
              disabled={viewOnly}
              value={item?.status}
              changehandler={(newValue) => handleWeekDays(newValue, index)}
            />
          ))}
        </Grid>
        <Grid item xs={12} md={3}>
          <CustomDatePicker label="Till Date">
            <DatePicker
              selected={watch('end_date')}
              onChange={(date) => handleEndDate(date)}
              className="custom-date-picker"
              disabled={viewOnly}
              dateFormat="dd/MM/yyyy"
              placeholderText="DD/MM/YYYY"
              isClearable
            />
          </CustomDatePicker>
        </Grid>
        {/* <Grid item xs={12} align="right">
          {!viewOnly && <MuiSubmitBtn type="button" text={t('check availability')} width="9rem" />}
        </Grid> */}
        <Grid item xs={12}>
          <ApptClassAvailabilityTable
            data={availabilityClassList}
            watch={watch}
            control={control}
            viewOnly={viewOnly}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default ApptClassAvailability;

{
  /* <MuiDatePicker
name="end_date"
label={t('End Date')}
readOnly={viewOnly}
handleChange={(newValue) => handleEndDate(newValue)}
inputFormat="dd-MM-yyyy"
isRequired={true}
control={control}
rules={{
  required: true,
}}
/> */
}
