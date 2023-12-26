import { Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Tooltip, Typography } from '@mui/material';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDateFormate, toSeconds } from '../../../../../constants/helper';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { AppointmentCalendarWrapper } from '../../../styles';
import AppointmentHeadCard from '../components/AppointmentHeadCard';
import AppointmentPatientCard from '../components/AppointmentPatientCard';
import { GetCreateAptStaff } from '../config/AppointmentApi';
import Fade from '@mui/material/Fade';
import {
  handleAppointmentData,
  handleAptTimeList,
  handleAptUniqueId,
  handleStaffDurationList,
  openCreateAppointment,
} from '../config/AppointmentSlice';
import { toast } from 'react-toastify';
import NoData from 'src/components/ui/NoData';
import { generateUniqueId } from 'src/utils/uniqueIds';
// import HolidayCard from './utils/blocks/HolidayCard';

const aptSkeleton = (
  <AppointmentCalendarWrapper component={Paper}>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]?.map((item) => (
          <TableRow key={item}>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </AppointmentCalendarWrapper>
);

const AppointmentCalendar = ({ loading, setIsTempPatient }) => {
  const dispatch = useDispatch();
  const linerStruc = 'repeating-linear-gradient(\n  113deg,\n   #dbdbdb,\n  #b5b5b5 0,\n  #c8c8c8 0,\n  #ffffff 3px\n)';
  const { staffdurationList, slotObj, dataSet, aptList, aptFilters, subspecialitiesWithIdList, practitionerList } =
    useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment } = roleHasPermissionList;
  // console.log({ slotObj, dataSet, aptList, practitionerList });

  const handleAppointFromCalendar = (docItem, statusCheck, timeItem) => {
    const oldDate = new Date(aptFilters?.date).toLocaleDateString('en-CA');
    const currentDate = new Date().toLocaleDateString('en-CA');
    setIsTempPatient(false);

    if (oldDate >= currentDate && statusCheck) {
      dispatch(
        handleAppointmentData({
          check: 'date',
          value: aptFilters?.date,
        })
      );

      dispatch(
        handleAppointmentData({
          check: 'spec',
          value: aptFilters?.speciality_id,
        })
      );
      dispatch(
        handleAppointmentData({
          check: 'subspec',
          value: aptFilters?.sub_speciality_id,
        })
      );

      dispatch(
        GetCreateAptStaff({
          sub_speciality_id: subspecialitiesWithIdList[0]?.id || '',
          appointment_date: getDateFormate(new Date(aptFilters?.date)),
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAppointmentData({
                check: 'doctor',
                value: docItem,
              })
            );
            dispatch(
              handleAptTimeList({
                doctor: docItem,
              })
            );

            dispatch(
              handleStaffDurationList({
                newValue: {
                  start_time: timeItem,
                },
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'startTime',
                value: {
                  start_time: timeItem?.slice(0, 5),
                  status: false,
                },
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'duration',
                value: staffdurationList[0],
              })
            );

            dispatch(openCreateAppointment(true));
            dispatch(handleAptUniqueId(generateUniqueId()));
            dispatch(RandomGeneratedCode('appointment'));
          }
        });
    } else {
      if (!slotObj?.holiday_information) toast.warn('Appointment not allowed.');
      else toast.warn(slotObj?.holiday_information?.description);
    }
  };

  const calcAptCount = useCallback((array, property) => {
    const total = array?.filter((filterItem) => filterItem?.staff_id === property?.id);
    return total?.length;
  }, []);

  const aptScreen = (
    <>
      <AppointmentCalendarWrapper component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell className="calendarcornor"></TableCell>
              {practitionerList?.map((item) => {
                return (
                  <TableCell key={item?.id} id={`${item?.id}_${item?.name}`}>
                    <AppointmentHeadCard staffProfile={item} aptCount={calcAptCount(aptList, item)} />
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody id="maintable" position="relative">
            {dataSet?.map((item, index) => {
              var isBorder = (index * 5) % Number(slotObj?.minutes_per_row) === 0;
              // console.log('123');
              return (
                <TableRow hover key={`${index}_${item}`}>
                  <TableCell
                    id={item?.id}
                    sx={{
                      height: `5px !important`,
                      border: 'none !important',
                      fontSize: isBorder ? '.876rem' : '0px',
                      borderTop: (t) =>
                        isBorder ? `1px dotted ${t.palette.gray.light} !important` : 'none !important',
                      borderRight: (t) => `1px dotted ${t.palette.gray.light} !important`,
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        visibility: isBorder ? 'visible' : 'hidden',
                        fontSize: isBorder ? '.876rem' : '0px',
                      }}
                    >
                      {item?.slice(0, 5)}
                    </Typography>
                  </TableCell>

                  {practitionerList?.map((docItem) => {
                    var aptArrr = aptList?.filter(
                      (filterItem) =>
                        filterItem?.staff_id === docItem?.id && toSeconds(filterItem?.start_time) === toSeconds(item)
                    );
                    var findOne = null;
                    var findTwo = null;
                    if (docItem?.roster?.available_status) {
                      findOne = docItem?.break_time?.find(
                        (breakTime) =>
                          toSeconds(item) >= toSeconds(breakTime?.start_time) &&
                          toSeconds(item) < toSeconds(breakTime?.end_time)
                      );
                      findTwo = docItem?.temp_break?.find(
                        (tempBreak) =>
                          toSeconds(item) >= toSeconds(tempBreak?.start_time) &&
                          toSeconds(item) < toSeconds(tempBreak?.end_time)
                      );
                    }

                    // console.log(findTwo);

                    var statusCheck =
                      toSeconds(docItem?.roster?.start_time) <= toSeconds(item) &&
                      toSeconds(docItem?.roster?.end_time) >= toSeconds(item) &&
                      !findOne?.start_time &&
                      !findTwo?.start_time;
                    return (
                      <Tooltip
                        title={findOne?.reason || findTwo?.reason}
                        arrow
                        TransitionComponent={Fade}
                        TransitionProps={{ timeout: 600 }}
                        followCursor
                      >
                        <TableCell
                          key={`${docItem?.id}_${item}`}
                          id={`${docItem?.id}_${item}`}
                          sx={{
                            position: 'relative',
                            background: statusCheck ? '#fff' : linerStruc,
                            cursor: statusCheck ? 'pointer' : 'not-allowed',
                            border: 'none !important',
                            borderTop: (t) =>
                              isBorder ? `1px dotted ${t.palette.gray.light} !important` : 'none !important',
                            borderRight: (t) => `1px dotted ${t.palette.gray.light} !important`,
                          }}
                          onClick={() => {
                            if (document.getElementById(`${docItem?.id}_${item}`).innerHTML === '') {
                              if (appointment?.add) {
                                handleAppointFromCalendar(docItem, statusCheck, item);
                              } else {
                                toast.warn("you don't have add appointment access.");
                              }
                            }
                          }}
                        >
                          {aptArrr?.map((aptItem, aptIndex) => {
                            var timediff = toSeconds(aptItem?.start_time) - toSeconds(item);
                            var docAppointments = aptArrr?.length;
                            return (
                              <AppointmentPatientCard
                                key={aptItem?.patient_id}
                                patientAppointment={aptItem}
                                top={timediff / 60}
                                left={
                                  aptIndex === 1
                                    ? docAppointments === 3
                                      ? '66.5'
                                      : '51'
                                    : aptIndex === 2
                                    ? '33.2'
                                    : '0'
                                }
                                width={100 / docAppointments}
                              />
                            );
                          })}
                        </TableCell>
                      </Tooltip>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </AppointmentCalendarWrapper>
    </>
  );

  return (
    <>{loading ? aptSkeleton : practitionerList?.length === 0 ? <NoData value="Doctor Available" /> : aptScreen}</>
  );
};

export default React.memo(AppointmentCalendar);

const currentTimeStyle = {
  borderBottom: '2px solid red',
  width: '100%',
  position: 'absolute',
  zIndex: 100,
};

// slotObj?.holiday_information !== null ? (
//   <HolidayCard cardText={slotObj?.holiday_information?.description} />
// ) : (
//  <></>
// );
{
  /* <Box
            sx={{
              borderBottom: '2px solid red',
              width: '100%',
              position: 'absolute',
              zIndex: 100,
              top: `${watch('timeCount')}px`,
            }}
            id="currentTimeLine"
          ></Box> */
}
// const date = new Date();
// const showTime = date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds();
// window.onload = currentTime();

// useEffect(() => {
//   const update = () => {
//     currentTime();
//     setValue('timeCount', watch('timeCount') + 1);
//   };
//   update();
//   const intervalId = setInterval(update, 1000);
//   return () => {
//     clearInterval(intervalId);
//   };
// }, []);
// docItem?.break_time?.map((breakTime) => {
//   if (
//     toSeconds(item) >= toSeconds(breakTime?.start_time) &&
//     toSeconds(item) < toSeconds(breakTime?.end_time)
//   ) {
//     var newdoc = document.getElementById(`${docItem?.id}_${item}`);
//     if (newdoc) {
//       newdoc.style.background = linerStruc;
//       newdoc.style.background = 'not-allowed';
//     }
//   }
// });
