import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useSelector } from 'react-redux';
import ApptClassAvailabilityModal from './ApptClassAvailabilityModal';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { CheckAvailability } from '../../../bulk-appointments/config/BulkAppointmentApi';
import { handleAvailability } from '../../../bulk-appointments/config/BulkAppointmentSlice';
import { getDateFormate } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';

const ApptClassAvailability = ({ watch, control }) => {
  const dispatch = useDispatch();
  const { weekArr } = useSelector((state) => state?.ApptClassSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { availabilityList } = useSelector((state) => state.BulkAppointmentSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;
  console.log(availabilityList)

  const handleCheckAvailability = () => {
    var arr = [];
    weekArr?.forEach((item) => {
      if (item?.status === true) arr.push(item?.day);
    });

    const body = {
      business_unit_id: logedBuID,
      session_per_day: 1,
      session_interval: 'Day',
      daysValues: arr,
      start_date: getDateFormate(new Date(watch('start_date'))),
      end_date: getDateFormate(new Date(watch('end_date'))),
      quantity: 2, // all week days sum like sun 2 then mon 2 ... 2+2 = 4
      no_of_session: 1,
      duration: 5, // calc. from service dur. plus
      start_time: watch('start_time')?.start_time,
      staff_id: watch('staff_id')?.id,
      sub_specialty_id: watch('sub_speciality_id')?.id,
    };
    dispatch(CheckAvailability(body))
      .unwrap()
      .then(({ data: { data } }) => {
        dispatch(
          handleAvailability({
            check: 'newList',
            newValue: data,
            startTime: watch('start_time')?.start_time,
            endTime: watch('end_time'),
            duration: watch('duration'),
            doctor: watch('staff_id'),
          })
        );
      });
  };

  return (
    <>
      <AccordionStyle defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Check Availability</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2} marginTop={0}>
            <Grid
              item
              xs={12}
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
                  value={item?.status}
                  //   changehandler={(newValue) =>
                  //     dispatch(
                  //       handleWeekDays({
                  //         selected: item?.day,
                  //         newValue,
                  //       })
                  //     )
                  //   }
                />
              ))}
            </Grid>
            <Grid item xs={12} align="right">
              <MuiSubmitBtn
                type="button"
                text={t('check availability')}
                width="9rem"
                onClick={() => handleCheckAvailability()}
              />
            </Grid>
            <Grid item xs={12}>
              <ApptClassAvailabilityModal data={availabilityList} control={control} />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default ApptClassAvailability;
