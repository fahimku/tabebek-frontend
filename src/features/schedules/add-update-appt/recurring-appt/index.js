import React from 'react';
import { Divider, Grid, styled } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { handleAptRecurring } from '../config/AddUpdateApptSlice';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { RecurringApptApi } from '../config/AddUpdateApptApi';
import moment from 'moment';
import RecurringApptTable from './RecurringApptTable';
import { fTime24 } from 'src/utils/formatTime';
import { getDaysArray } from '../../pages/appointment-classes/add-update-appt-class';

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
  const { aptRecurringweek, recurringList } = useSelector((state) => state.AddUpdateApptSlice);

  const handleWeekDays = (newValue, index) => {
    dispatch(
      handleAptRecurring({
        check: 'status',
        newValue,
        index,
      })
    );
  };
  console.log(watch('speciality_id'));

  const handleTillDate = (newValue) => {
    var arr = [];
    aptRecurringweek?.map((item) => {
      if (item?.status) arr.push(item?.day);
    });
    var dayArr = getDaysArray(watch('date'), newValue, arr);
    const body = {
      business_unit_id: userData?.default_login_business_unit_id,
      session_per_day: 1,
      session_interval: 'Day',
      daysValues: arr,
      start_date: moment(watch('date')).format('DD-MM-YYYY'),
      end_date: moment(newValue).format('DD-MM-YYYY'),
      quantity: dayArr?.length,
      no_of_session: 1,
      start_time: fTime24(watch('start_time')) || '',
      duration: watch('duration'),
      staff_id: watch('staff_id')?.id,
      sub_specialty_id: watch('speciality_id')?.sub_specialities[0]?.index,
    };
    dispatch(RecurringApptApi(body));
  };

  return (
    <>
      <RecurringWrapper marginTop marginBottom container spacing={2}>
        <Grid item xs={12}>
          <Divider />
        </Grid>
        <Grid item xs={12} md={9} className="weekStyle">
          {aptRecurringweek?.map((i, index) => {
            return (
              <MuiCheckBox
                key={i?.id}
                label={i?.day}
                value={i?.status}
                changehandler={(newValue) => handleWeekDays(newValue, index)}
              />
            );
          })}
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="till_date"
            label={t('Till Date')}
            inputFormat="dd-MM-yyyy"
            isRequired={watch('repeat_appt')}
            handleChange={(newValue) => handleTillDate(newValue)}
            control={control}
            rules={{
              required: watch('repeat_appt'),
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <RecurringApptTable />
        </Grid>
      </RecurringWrapper>
    </>
  );
};

export default RecurringAppt;
