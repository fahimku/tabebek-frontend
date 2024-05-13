import { Grid } from '@mui/material';
import React from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useSelector } from 'react-redux';
import ApptClassAvailabilityTable from './ApptClassAvailabilityTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handleClassAvailabilityTable, handleClassDays } from '../../config/ApptClassSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';

const ApptClassAvailability = ({ watch, control, viewOnly, setValue }) => {
  const dispatch = useDispatch();
  const { weekArr, availabilityClassList } = useSelector((state) => state?.ApptClassSlice);

  const handleEndDate = (date) => {
    setValue('end_date', date);
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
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
              changehandler={(newValue) => {
                dispatch(handleClassAvailabilityTable({ check: 'empty' }));
                dispatch(
                  handleClassDays({
                    check: 'add',
                    newValue,
                    index,
                  })
                );
              }}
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
        <Grid item xs={12} align="right">
          {!viewOnly && <MuiSubmitBtn text={t('check availability')} width="9rem" />}
        </Grid>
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
