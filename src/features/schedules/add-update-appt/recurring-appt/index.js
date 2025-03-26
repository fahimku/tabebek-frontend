import React, { useEffect, useState } from 'react';
import { Divider, Grid, styled } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { handleAppointmentRepeatSaving, handleAptRecurring } from '../config/AddUpdateApptSlice';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { RecurringApptApi } from '../config/AddUpdateApptApi';
import moment from 'moment';
import RecurringApptTable from './RecurringApptTable';
import { fTime24 } from 'src/utils/formatTime';
import { getDaysArray } from '../../pages/appointment-classes/add-update-appt-class';
import { toast } from 'react-toastify';

// -------------------------------------------------

const RecurringWrapper = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  '.MuiDivider-root': {
    width: '100%',
  },
}));

const RecurringAppt = ({ control, watch }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { apptModalDetails, appointmentAvaliablity, aptRecurringweek, recurringList, minTillDate, singleApptData } =
    useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const [show, setShow] = useState(false);

  useEffect(() => {
    if (singleApptData) {
      setShow(true);
    }
  }, []);

  // console.log({ aptRecurringweek });

  const checkApptAvailability = (dArr) => {
    const isTrue = watch('staff_id')?.id && watch('speciality_id')?.id;
    if (!isTrue) toast.warn('Please fill data');
    else {
      var subSp = watch('speciality_id')?.sub_specialities;
      var arr = [];
      dArr?.map((item) => {
        if (item?.status) arr.push(item?.day);
      });
      var startDate = moment(watch('date')).add(1, 'day');
      var dayArr = getDaysArray(startDate, watch('till_date'), arr);
      const body = {
        business_unit_id: logedinBusinessunitList[0]?.id,
        session_per_day: 1,
        session_interval: 'Day',
        daysValues: arr,
        start_date: startDate.format('DD-MM-YYYY'),
        end_date: moment(watch('till_date')).format('DD-MM-YYYY'),
        quantity: dayArr?.length,
        no_of_session: 1,
        appointment_status: watch('appointment_status')?.id,
        start_time: fTime24(watch('start_time')) || '',
        duration: watch('duration'),
        staff_id: watch('staff_id')?.id,
        sub_specialty_id: subSp?.length > 0 ? subSp[0]?.id : '',
      };

      dispatch(RecurringApptApi(body));
    }
  };

  const handleWeekDays = (newValue, index) => {
    const findObj = aptRecurringweek[index];
    Object.freeze(findObj);
    var fObj = { ...findObj };
    fObj.status = newValue;
    var arr = [...aptRecurringweek];
    arr[index] = fObj;
    dispatch(
      handleAptRecurring({
        check: 'WEEKDAYS',
        list: arr,
      })
    );
    checkApptAvailability(arr);
  };

  const handleTillDate = () => {
    checkApptAvailability(aptRecurringweek);
  };

  return (
    <>
      <RecurringWrapper marginTop marginBottom container spacing={2}>
        <Grid item xs={12}>
          <Divider />
        </Grid>
        <Grid item xs={12} md={8.5} className="weekStyle">
          {aptRecurringweek?.map((i, index) => {
            return (
              <MuiCheckBox
                key={i?.id}
                label={i?.day}
                disabled={viewOnly}
                value={i?.status}
                changehandler={(newValue) => handleWeekDays(newValue, index)}
              />
            );
          })}
        </Grid>
        <Grid item xs={12} md={3.5}>
          <MuiDatePicker
            name="till_date"
            label={t('till_date')}
            minDate={minTillDate || watch('date')}
            inputFormat="dd-MM-yyyy"
            isRequired={watch('repeat_appt')}
            handleChange={(newValue) => handleTillDate(newValue)}
            disabled={viewOnly}
            control={control}
            rules={{
              required: watch('repeat_appt'),
            }}
          />
        </Grid>
        {recurringList?.length > 0 && (
          <Grid
            item
            xs={12}
            sx={{
              paddingTop: '0px',
            }}
          >
            <MuiCheckBox
              label={t('want_to_see_availability')}
              value={show}
              changehandler={(newValue) => {
                setShow(newValue);
              }}
            />
          </Grid>
        )}
        {show && (
          <Grid item xs={12}>
            <RecurringApptTable watch={watch} control={control} />
          </Grid>
        )}
      </RecurringWrapper>
    </>
  );
};

export default RecurringAppt;
