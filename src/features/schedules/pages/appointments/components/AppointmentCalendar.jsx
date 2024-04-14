import { Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Tooltip, Typography } from '@mui/material';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDateFormate, toSeconds } from '../../../../../constants/helper';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { AppointmentCalendarWrapper, CApptCell, CTimeCell } from '../../../styles';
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
import ApptSkeleton from '../skeletons/ApptSkeleton';
import AppointmentClassCard from './AppointmentClassCard';
import moment from 'moment';
// import HolidayCard from './utils/blocks/HolidayCard';

const AppointmentCalendar = ({ loading, setIsTempPatient }) => {
  const dispatch = useDispatch();
  const {
    staffdurationList,
    slotObj,
    dataSet,
    classAppts,
    aptList,
    aptFilters,
    subspecialitiesWithIdList,
    practitionerList,
  } = useSelector((state) => state.AppointmentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment } = roleHasPermissionList;
  // console.log({ slotObj, dataSet, aptList, practitionerList });
  const ptAppt =
    logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.setting?.past_time_appointments?.split(' ');
  const ptValue = Number(ptAppt[0] || 0);
  const ptType = ptAppt[1]?.toLowerCase() || '';

  const handleAppointFromCalendar = (docItem, statusCheck, timeItem) => {
    const oldDate = moment(new Date(aptFilters?.date), 'YYYY-MM-DDTHH:mm:ss');
    const currentDate = moment(new Date(), 'YYYY-MM-DD');
    const newDateValue = currentDate.clone().subtract(ptValue, `${ptType}`);
    const newToday = moment(newDateValue).format('YYYY-MM-DDTHH:mm:ss');
    // console.log('fDate:', currentDate);
    // console.log('newToday:', newToday);
    // console.log('aptFilters?.date:', moment(aptFilters?.date).format('YYYY-MM-DD HH:mm'));
    // console.log('currentDate', currentDate);
    setIsTempPatient(false);

    if (oldDate.isBefore(newToday)) {
      console.log(oldDate, newToday, 'oldDate is before newToday');
    } else if (oldDate.isSame(newToday)) {
      console.log(oldDate, newToday, 'oldDate is the same as newToday');
    } else {
      console.log(oldDate, newToday, 'oldDate is after newToday');
    }

    if (oldDate.isAfter(newToday) && statusCheck) {
      dispatch(openCreateAppointment(true));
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
            const findOne = data?.data?.find((i) => i?.id === docItem?.staff_id?.id);
            dispatch(
              handleAppointmentData({
                check: 'doctor',
                value: findOne,
              })
            );
            dispatch(
              handleAptTimeList({
                doctor: findOne,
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
                value: '15',
              })
            );

            dispatch(handleAptUniqueId(generateUniqueId()));
            dispatch(RandomGeneratedCode('appointment'));
          }
        });
    } else {
      if (!slotObj?.holiday_information) toast.warn('Appointment not allowed.');
      else toast.warn(slotObj?.holiday_information?.description);
    }
  };

  const handleCreateAppt = (cell_id, docItem, item) => {
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    if (document.getElementById(cell_id).innerHTML === '') {
      if (!appointment?.add) toast.warn("you don't have add appointment access.");
      else handleAppointFromCalendar(docItem, docItem?.statusCheck, item?.time);
    }
  };

  const calcAptCount = useCallback((array, classAppts, property) => {
    const total1 = array?.filter((filterItem) => filterItem?.staff_id === property?.id);
    const total2 = classAppts?.filter((filterItem) => filterItem?.staff_id === property?.id);
    return total1?.length + total2?.length;
  }, []);

  const renderPatientCard = useCallback((item, docItem, aptItem, aptIndex) => {
    var timediff = toSeconds(aptItem?.start_time) - toSeconds(item?.time);
    var docAppointments = docItem?.aptArr?.length;
    return (
      <AppointmentPatientCard
        key={aptItem?.patient_id}
        patientAppointment={aptItem}
        top={timediff / 60}
        left={aptIndex === 1 ? (docAppointments === 3 ? '66.5' : '51') : aptIndex === 2 ? '33.2' : '0'}
        width={100 / docAppointments}
      />
    );
  }, []);

  const renderClassCard = useCallback((item, docItem, aptItem, aptIndex) => {
    var timediff = toSeconds(aptItem?.start_time) - toSeconds(item?.time);
    var apptLen = docItem?.classArr?.length;
    return (
      <AppointmentClassCard
        key={aptItem?.id}
        classInfo={aptItem}
        top={timediff / 60}
        left={aptIndex === 1 ? (apptLen === 3 ? '66.5' : '51') : aptIndex === 2 ? '33.2' : '0'}
        width={100 / apptLen}
      />
    );
  }, []);

  return (
    <>
      {loading ? (
        <ApptSkeleton />
      ) : dataSet?.length === 0 ? (
        <NoData value="Roster available on selected date" />
      ) : practitionerList?.length === 0 ? (
        <NoData value="Doctor Available" />
      ) : (
        <AppointmentCalendarWrapper component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell className="calendarcornor"></TableCell>
                {practitionerList?.map((item) => {
                  return (
                    <TableCell key={item?.id} id={`${item?.id}_${item?.name}`}>
                      <AppointmentHeadCard staffProfile={item} aptCount={calcAptCount(aptList, classAppts, item)} />
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>

            <TableBody id="maintable" position="relative">
              {dataSet?.map((item, index) => {
                var isBorder = (index * 5) % Number(slotObj?.minutes_per_row) === 0;
                return (
                  <TableRow key={`${index}_${item?.time}`}>
                    <CTimeCell id={item?.time} isBorder={isBorder}>
                      <Typography component="span" className="timeTypo">
                        {item?.time}
                      </Typography>
                    </CTimeCell>

                    {item?.docArr?.map((docItem, dIndex) => {
                      return (
                        <>
                          {docItem?.findOne?.reason || docItem?.findTwo?.reason ? (
                            <Tooltip
                              title=""
                              // arrow
                              // TransitionComponent={Fade}
                              // TransitionProps={{ timeout: 600 }}
                              // followCursor
                            >
                              <CApptCell
                                key={`${docItem?.staff_id?.id}_${item?.time}`}
                                id={`${docItem?.staff_id?.id}_${item?.time}`}
                                isBorder={isBorder}
                                isLine={docItem?.findOne ? '#b3b3b3' : docItem?.findTwo ? '#ff000036' : ''}
                                statusCheck={docItem?.statusCheck}
                                onClick={() =>
                                  handleCreateAppt(`${docItem?.staff_id?.id}_${item?.time}`, docItem, item)
                                }
                              >
                                {(isBorder && (docItem?.findOne?.reason || docItem?.findTwo?.reason)) || ''}
                                {docItem?.aptArr?.map((aptItem, aptIndex) =>
                                  renderPatientCard(item, docItem, aptItem, aptIndex)
                                )}
                                {docItem?.classArr?.map((aptItem, aptIndex) =>
                                  renderClassCard(item, docItem, aptItem, aptIndex)
                                )}
                              </CApptCell>
                            </Tooltip>
                          ) : (
                            <CApptCell
                              key={`${docItem?.staff_id?.id}_${item?.time}`}
                              id={`${docItem?.staff_id?.id}_${item?.time}`}
                              isBorder={isBorder}
                              isLine={docItem?.findOne ? '#b3b3b3' : docItem?.findTwo ? '#ff000036' : ''}
                              statusCheck={docItem?.statusCheck}
                              onClick={() => handleCreateAppt(`${docItem?.staff_id?.id}_${item?.time}`, docItem, item)}
                            >
                              {docItem?.aptArr?.map((aptItem, aptIndex) =>
                                renderPatientCard(item, docItem, aptItem, aptIndex)
                              )}
                              {docItem?.classArr?.map((aptItem, aptIndex) =>
                                renderClassCard(item, docItem, aptItem, aptIndex)
                              )}
                            </CApptCell>
                          )}
                        </>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </AppointmentCalendarWrapper>
      )}
    </>
  );
};

export default AppointmentCalendar;

const currentTimeStyle = {
  borderBottom: '2px solid red',
  width: '100%',
  position: 'absolute',
  zIndex: 100,
};

{
  /* <>
{docItem?.findOne?.reason || docItem?.findTwo?.reason ? (
  <Tooltip
    title={docItem?.findOne?.reason || docItem?.findTwo?.reason}
    arrow
    TransitionComponent={Fade}
    TransitionProps={{ timeout: 600 }}
    followCursor
  >
    <CApptCell
      key={`${docItem?.staff_id?.id}_${item?.time}`}
      id={`${docItem?.staff_id?.id}_${item?.time}`}
      isBorder={isBorder}
      isLine={docItem?.findOne?.reason || docItem?.findTwo?.reason}
      statusCheck={docItem?.statusCheck}
      onClick={() =>
        handleCreateAppt(`${docItem?.staff_id?.id}_${item?.time}`, docItem, item)
      }
    >
      {(isBorder && (docItem?.findOne?.reason || docItem?.findTwo?.reason)) || ''}
      {docItem?.aptArr?.map((aptItem, aptIndex) =>
        renderPatientCard(item, docItem, aptItem, aptIndex)
      )}
      {docItem?.classArr?.map((aptItem, aptIndex) =>
        renderClassCard(item, docItem, aptItem, aptIndex)
      )}
    </CApptCell>
  </Tooltip>
) : (
  <CApptCell
    key={`${docItem?.staff_id?.id}_${item?.time}`}
    id={`${docItem?.staff_id?.id}_${item?.time}`}
    isBorder={isBorder}
    isLine={docItem?.findOne?.reason || docItem?.findTwo?.reason}
    statusCheck={docItem?.statusCheck}
    onClick={() => handleCreateAppt(`${docItem?.staff_id?.id}_${item?.time}`, docItem, item)}
  >
    {docItem?.aptArr?.map((aptItem, aptIndex) =>
      renderPatientCard(item, docItem, aptItem, aptIndex)
    )}
    {docItem?.classArr?.map((aptItem, aptIndex) =>
      renderClassCard(item, docItem, aptItem, aptIndex)
    )}
  </CApptCell>
)}
</> */
}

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
//       newdoc.style.background = 'not-allowed';
//     }
//   }
// });
