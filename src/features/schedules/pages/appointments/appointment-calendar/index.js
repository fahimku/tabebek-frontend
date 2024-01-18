import { Fade, Paper, Table, TableBody, TableCell, TableHead, TableRow, Tooltip, Typography } from '@mui/material';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppointmentCalendarWrapper, linerStruc } from 'src/features/schedules/styles';
import AppointmentHeadCard from '../components/AppointmentHeadCard';
import { getDateFormate, toSeconds } from 'src/constants/helper';
import AppointmentPatientCard from '../components/AppointmentPatientCard';
import {
  handleAppointmentData,
  handleAptTimeList,
  handleAptUniqueId,
  handleStaffDurationList,
  openCreateAppointment,
} from '../config/AppointmentSlice';
import { GetCreateAptStaff } from '../config/AppointmentApi';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { toast } from 'react-toastify';
import { generateUniqueId } from 'src/utils/uniqueIds';

const AppointmentCalendar = () => {
  const dispatch = useDispatch();
  const { practitionerList, slotObj, dataSet, aptList } = useSelector((state) => state.ApptCalendarSlice);
  const { aptFilters, staffdurationList, subspecialitiesWithIdList } = useSelector((state) => state.AppointmentSlice);
  //   console.log({ slotObj, dataSet, aptList, practitionerList });

  const handleAppointFromCalendar = (docItem, statusCheck, timeItem) => {
    const oldDate = new Date(aptFilters?.date).toLocaleDateString('en-CA');
    const currentDate = new Date().toLocaleDateString('en-CA');
    // setIsTempPatient(false);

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

  return (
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
              console.log('123');
              return (
                <TableRow key={`${index}_${item}`}>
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
                        key={`${docItem?.id}_${item}`}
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
                              handleAppointFromCalendar(docItem, statusCheck, item);
                              //   if (appointment?.add) {
                              //   } else {
                              //     toast.warn("you don't have add appointment access.");
                              //   }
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
};

export default AppointmentCalendar;
