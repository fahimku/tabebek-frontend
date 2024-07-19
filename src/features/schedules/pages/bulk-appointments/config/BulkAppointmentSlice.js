import { createSlice, current } from '@reduxjs/toolkit';
import { map } from 'jquery';
import moment from 'moment';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const checkStatusTable = (payload) => {
  const roster = payload?.newValue?.checkAvlData?.roster_info?.roster;
  // const classTime = payload?.newValue?.info?.roster_info?.class_time;
  // const customBreak = payload?.newValue?.info?.roster_info?.custom_break;
  // const bookTime = payload?.newValue?.info?.roster_info?.book_time;
  // const tempBreak = payload?.newValue?.info?.roster_info?.temp_break;
  const classTime = payload?.newValue?.checkAvlData?.roster_info?.class_time;
  const customBreak = payload?.newValue?.checkAvlData?.roster_info?.custom_break;
  const bookTime = payload?.newValue?.checkAvlData?.roster_info?.book_time;
  const tempBreak = payload?.newValue?.checkAvlData?.roster_info?.temp_break;
  // console.log('payload?.newValue?.checkAvlData', payload?.newValue?.checkAvlData);

  const start_t = moment(payload?.newValue.startTime, 'hh:mm A').format('HH:mm');
  const end_t = moment(moment(payload?.newValue.startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
    .add(payload?.newValue.duration, 'minutes')
    .format('HH:mm A');

  let status = 'Available';
  let color_code = '#168949';

  if (roster?.available_status) {
    if (start_t < roster?.start_time || end_t > roster?.end_time) {
      status = 'UnAvailable';
      color_code = 'red';
    } else if (customBreak && customBreak.length > 0) {
      let available = true;
      const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
      const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

      customBreak.forEach((val) => {
        if (available) {
          const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
          const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

          // Check if the new time slot overlaps with the existing slot
          if (
            (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
            (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
            (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
          ) {
            available = false;
          }
        }
      });

      if (!available) {
        status = 'UnAvailable';
        color_code = 'red';
      }
    } else if (tempBreak && tempBreak.length > 0) {
      let available = true;
      const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
      const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

      tempBreak.forEach((val) => {
        if (available) {
          const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
          const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

          // Check if the new time slot overlaps with the existing slot
          if (
            (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
            (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
            (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
          ) {
            available = false;
          }
        }
      });

      if (!available) {
        status = 'UnAvailable';
        color_code = 'red';
      }
    } else if (bookTime && bookTime.length > 0) {
      let available = true;
      const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
      const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

      bookTime.forEach((val) => {
        if (available) {
          const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
          const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

          // Check if the new time slot overlaps with the existing slot
          if (
            (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
            (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
            (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
          ) {
            available = false;
          }
        }
      });

      if (!available) {
        status = 'UnAvailable';
        color_code = 'red';
      }
    } else if (classTime && classTime.length > 0) {
      let available = true;
      const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
      const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

      classTime.forEach((val) => {
        if (available) {
          console.log('start_t', start_t, 'end_t', newEndTime);

          const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
          const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

          // Check if the new time slot overlaps with the existing slot
          if (
            (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
            (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
            (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
          ) {
            available = false;
          }
        }
      });

      if (!available) {
        status = 'UnAvailable';
        color_code = 'red';
      }
    }
  } else {
    status = 'UnAvailable';
    color_code = 'red';
  }
  return { color_code, status };
};

const BulkAppointmentSlice = createSlice({
  name: 'bulkApt',
  initialState: {
    bulkAppoinmentList: [],
    calendarStaffBlkAptList: [],
    singlePendingBulk: {},
    availabilityList: [],
    bulkSlotTimeList: [],
    bulkBUList: [],
    bulkSpecialityList: [],
    bulkSubSpecialityList: [],
    bulkDoctorList: [],
    singleCompletedBulk: {},
    tableDocValue: {},
    filtersBulkApt: {
      patient_id: '',
      start_date: '',
      end_date: '',
      insurance_id: '',
      credit_id: '',
      so_number: '',
      bill_type: '',
    },
    filtersCompleteBulkApt: {
      patient_id: '',
      start_date: '',
      end_date: '',
      insurance_id: '',
      credit_id: '',
      so_number: '',
      bill_type: '',
    },

    weekDaysList: [
      {
        day: 'Sunday',
      },
      {
        id: 2,
        status: false,
        day: 'Monday',
      },
      {
        id: 3,
        status: false,
        day: 'Tuesday',
      },
      {
        id: 4,
        status: false,
        day: 'Wednesday',
      },
      {
        id: 5,
        status: false,
        day: 'Thursday',
      },
      {
        id: 6,
        status: false,
        day: 'Friday',
      },
      {
        id: 7,
        status: false,
        day: 'Saturday',
      },
    ],
  },
  reducers: {
    handleCompleteFiltersBulkApt: (state, { payload }) => {
      state.filtersCompleteBulkApt[payload.check] = payload.value;
    },
    handleCompleteResetFilters: (state, _) => {
      state.filtersCompleteBulkApt = {
        patient_id: '',
        start_date: '',
        end_date: '',
        insurance_id: '',
        credit_id: '',
        so_number: '',
        bill_type: '',
      };
    },
    handleFiltersBulkApt: (state, { payload }) => {
      state.filtersBulkApt[payload.check] = payload.value;
    },
    handleResetFilters: (state, _) => {
      state.filtersBulkApt = {
        patient_id: '',
        start_date: '',
        end_date: '',
        insurance_id: '',
        credit_id: '',
        so_number: '',
        bill_type: '',
      };
    },

    handleSpSubspDocList: (state, { payload }) => {
      var arr = [...state.bulkSpecialityList];
      if (payload.check === 'add') {
        state.bulkSubSpecialityList = arr[0]?.sub_specialities;
        // state.bulkDoctorList = arr[0]?.sub_specialities[0]?.doctorInfo;
      } else {
        arr?.map((item) => {
          if (item?.id === payload?.spId) {
            state.bulkSubSpecialityList = item?.sub_specialities;
            // item?.sub_specialities?.map((subItem) => {
            //   if (subItem?.id === payload.subSpId) state.bulkDoctorList = subItem?.doctorInfo;
            // });
          }
        });
      }
    },
    handleBulkData: (state, { payload }) => {
      if (payload?.check === 'sp') {
        state.bulkSubSpecialityList = payload?.data?.sub_specialities;
      }
    },
    handleTableDoc: (state, { payload }) => {
      state.tableDocValue = payload;
    },
    handleBulkTimeList: (state, { payload }) => {
      var newArr = [];
      var t1 = toSeconds(payload?.doctor?.roster?.start_time);
      var t2 = toSeconds(payload?.doctor?.roster?.end_time);
      var minsPerRows = Number(5) * 60;
      var checkDurationDisable = t2 - Number(payload.duration) * 60;

      for (t1; t1 < t2; t1 = t1 + minsPerRows) {
        var t1Time = toHoursAndMinutes(t1);

        var newObj = {
          start_time: t1Time?.slice(0, 5),
          status: false,
        };

        if (payload?.doctor?.roster?.available_status) {
          if (t1 > checkDurationDisable) {
            newObj.status = true;
          }
          payload?.doctor?.break_time?.map((breakTime) => {
            if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
              newObj.status = true;
            }
          });
        } else {
          newObj.status = true;
        }
        newArr.push(newObj);
      }

      state.bulkSlotTimeList = newArr;
    },
    handleTableChange: (state, { payload }) => {
      let arr = [...state.availabilityList];

      if (payload?.check === 'doc') {
        arr[payload.index].doctor = payload?.newValue;
        arr[payload.index].info = payload?.slots;
        arr[payload.index].speciality = payload?.slots?.data[0];

        const roster = payload?.slots?.roster_info?.roster;
        const classTime = payload?.slots?.roster_info?.class_time;
        const customBreak = payload?.slots?.roster_info?.custom_break;
        const tempBreak = payload?.slots?.roster_info?.temp_break;
        const bookTime = payload?.slots?.roster_info?.book_time;
        const start_t = moment(arr[payload.index].startTime, 'hh:mm A').format('HH:mm');

        const end_t = moment(moment(arr[payload.index].startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
          .add(arr[payload.index].duration, 'minutes')
          .format('HH:mm A');
        arr[payload.index].endTime = end_t;

        let status = 'Available';
        let color_code = '#168949';

        if (roster?.available_status) {
          if (start_t < roster?.start_time || end_t > roster?.end_time) {
            status = 'UnAvailable';
            color_code = 'red';
          } else if (customBreak && customBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            customBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (tempBreak && tempBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            tempBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (bookTime && bookTime.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            bookTime.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (classTime && classTime.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            classTime.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          }
        } else {
          status = 'UnAvailable';
          color_code = 'red';
        }
        arr[payload.index].status = status;
        arr[payload.index].color_code = color_code;

        state.availabilityList = arr;
      } else if (payload?.check === 'date') {
        arr[payload.index].date = payload.newValue;
        arr[payload.index].info = payload?.slots;

        const roster = payload?.slots?.roster_info?.roster;
        const classTime = payload?.slots?.roster_info?.class_time;
        const customBreak = payload?.slots?.roster_info?.custom_break;
        const bookTime = payload?.slots?.roster_info?.book_time;
        const tempBreak = payload?.slots?.roster_info?.temp_break;

        const start_t = moment(arr[payload.index].startTime, 'hh:mm A').format('HH:mm');
        const end_t = moment(moment(arr[payload.index].startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
          .add(arr[payload.index].duration, 'minutes')
          .format('HH:mm A');

        arr[payload.index].endTime = end_t;

        let status = 'Available';
        let color_code = '#168949';

        if (roster?.available_status) {
          if (start_t < roster?.start_time || end_t > roster?.end_time) {
            status = 'UnAvailable';
            color_code = 'red';
          } else if (customBreak && customBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            customBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (tempBreak && tempBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            tempBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (bookTime && bookTime.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            bookTime.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (classTime && classTime.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            classTime.forEach((val) => {
              if (available) {
                console.log('start_t', start_t, 'end_t', newEndTime);

                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          }
        } else {
          status = 'UnAvailable';
          color_code = 'red';
        }
        arr[payload.index].status = status;
        arr[payload.index].color_code = color_code;

        state.availabilityList = arr;
      } else if (payload?.check === 'startTime') {
        arr[payload.index].startTime = payload.newValue;
        const startTime = moment(payload.newValue, 'hh:mm A').format('HH:mm');
        const duration = Number(arr[payload.index].duration);
        const end_t = moment(startTime, 'HH:mm').add(duration, 'minutes').format('hh:mm A');

        arr[payload.index].endTime = end_t;

        const roster = arr[payload.index]?.info?.roster_info?.roster;
        const classTime = arr[payload.index]?.info?.roster_info?.class_time;
        const customBreak = arr[payload.index]?.info?.roster_info?.custom_break;
        const tempBreak = arr[payload.index]?.info?.roster_info?.temp_break;
        const bookTime = arr[payload.index]?.info?.roster_info?.book_time;
        const start_t = moment(payload.newValue, 'hh:mm A').format('HH:mm');

        let status = 'Available';
        let color_code = '#168949';
        arr[payload.index].check = '';

        if (roster?.available_status) {
          if (start_t < roster?.start_time || end_t > roster?.end_time) {
            status = 'UnAvailable';
            color_code = 'red';
            arr[payload.index].check = 'roster';
          } else if (customBreak && customBreak.length > 0 && arr[payload.index].check === '') {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            customBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
              arr[payload.index].check = 'customBreak';
            }
          } else if (bookTime && bookTime.length > 0 && arr[payload.index].check === '') {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            bookTime.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
              arr[payload.index].check = 'bookTime';
            }
          } else if (tempBreak && tempBreak.length > 0 && arr[payload.index].check === '') {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            tempBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
              arr[payload.index].check = 'tempBreak';
            }
          } else if (classTime && classTime.length > 0 && arr[payload.index].check === '') {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            classTime.forEach((val) => {
              if (available) {
                console.log('start_t', start_t, 'end_t', newEndTime);

                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
              arr[payload.index].check = 'classTime';
            }
          }
        } else {
          status = 'UnAvailable';
          color_code = 'red';
          arr[payload.index].check = 'available_status';
        }
        arr[payload.index].status = status;
        arr[payload.index].color_code = color_code;
        const newArr = arr.map((val, index) => {
          const obj = { ...val };

          // if (!arr[payload.index].check || !arr[payload.index].check === 'Session') {
          //   if (arr[payload.index].date === obj.date) {
          //     const currentEndTime = moment(obj.endTime, ['h:mm A']).format('HH:mm');

          //     if (start_t > currentEndTime) {
          //       obj.status = 'Available';
          //       obj.color_code = '#168949';
          //       obj[payload.index].check = '';
          //     } else {
          //       obj.status = 'Unavailable';
          //       obj.color_code = 'red';
          //       arr[payload.index].check = 'Session';
          //     }
          //   }
          //   // else {
          //   //   obj.status = 'Available';
          //   //   obj.color_code = '#168949';
          //   // }
          // }

          return obj;
        });
        arr = newArr;

        state.availabilityList = arr;
      } else if (payload?.check === 'speciality') {
        arr[payload.index].speciality = payload.newValue;
        // const end_t = moment(moment(arr[payload.index].startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
        //   .add(payload.newValue, 'minutes')
        //   .format('HH:mm A');
        // arr[payload.index].endTime = end_t;

        // const roster = arr[payload.index]?.info?.roster_info?.roster;
        // const start_t = moment(payload.newValue, 'hh:mm A').format('HH:mm');
        // const classTime = arr[payload.index]?.info?.roster_info?.class_time;
        // const customBreak = arr[payload.index]?.info?.roster_info?.custom_break;
        // const bookTime = arr[payload.index]?.info?.roster_info?.book_time;
        // const tempBreak = arr[payload.index]?.info?.roster_info?.temp_break;

        // let status = 'Available';
        // let color_code = '#168949';

        // console.log('hello ::: tempBreak', tempBreak);

        // if (roster?.available_status) {
        //   if (start_t < roster?.start_time || end_t > roster?.end_time) {
        //     status = 'UnAvailable';
        //     color_code = 'red';
        //   } else if (!1 && customBreak && customBreak.length > 0) {
        //     let available = true;
        //     const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
        //     const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

        //     customBreak.forEach((val) => {
        //       if (available) {
        //         const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
        //         const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

        //         // Check if the new time slot overlaps with the existing slot
        //         if (
        //           (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
        //           (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
        //           (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
        //         ) {
        //           available = false;
        //         }
        //       }
        //     });

        //     if (!available) {
        //       status = 'UnAvailable';
        //       color_code = 'red';
        //     }
        //   } else if (!1 && bookTime && bookTime.length > 0) {
        //     console.log('book time --> durations');
        //     let available = true;
        //     const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
        //     const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

        //     bookTime.forEach((val) => {
        //       if (available) {
        //         const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
        //         const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

        //         // Check if the new time slot overlaps with the existing slot
        //         if (
        //           (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
        //           (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
        //           (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
        //         ) {
        //           available = false;
        //         }
        //       }
        //     });

        //     if (!available) {
        //       status = 'UnAvailable';
        //       color_code = 'red';
        //     }
        //   } else if (tempBreak && tempBreak.length > 0) {
        //     let available = true;
        //     const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
        //     const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

        //     tempBreak.forEach((val) => {
        //       if (available) {
        //         const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
        //         const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

        //         // Check if the new time slot overlaps with the existing slot

        //         if (
        //           (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
        //           (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
        //           (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
        //         ) {
        //           available = false;
        //         }
        //       }
        //     });

        //     if (!available) {
        //       status = 'UnAvailable';
        //       color_code = 'red';
        //     }
        //   } else if (!1 && classTime && classTime.length > 0) {
        //     let available = true;
        //     const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
        //     const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

        //     classTime.forEach((val) => {
        //       if (available) {
        //         console.log('start_t', start_t, 'end_t', newEndTime);

        //         const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
        //         const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

        //         // Check if the new time slot overlaps with the existing slot
        //         if (
        //           (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
        //           (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
        //           (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
        //         ) {
        //           available = false;
        //         }
        //       }
        //     });

        //     if (!available) {
        //       status = 'UnAvailable';
        //       color_code = 'red';
        //     }
        //   }
        // } else {
        //   status = 'UnAvailable';
        //   color_code = 'red';
        // }
        // arr[payload.index].status = status;
        // arr[payload.index].color_code = color_code;
        state.availabilityList = arr;
      } else if (payload?.check === 'duration') {
        arr[payload.index].duration = payload.newValue;
        const end_t = moment(moment(arr[payload.index].startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
          .add(payload.newValue, 'minutes')
          .format('HH:mm A');
        arr[payload.index].endTime = end_t;

        const roster = arr[payload.index]?.info?.roster_info?.roster;
        const start_t = moment(payload.newValue, 'hh:mm A').format('HH:mm');
        const classTime = arr[payload.index]?.info?.roster_info?.class_time;
        const customBreak = arr[payload.index]?.info?.roster_info?.custom_break;
        const bookTime = arr[payload.index]?.info?.roster_info?.book_time;
        const tempBreak = arr[payload.index]?.info?.roster_info?.temp_break;

        let status = 'Available';
        let color_code = '#168949';

        console.log('hello ::: tempBreak', tempBreak);

        if (roster?.available_status) {
          if (start_t < roster?.start_time || end_t > roster?.end_time) {
            status = 'UnAvailable';
            color_code = 'red';
          } else if (customBreak && customBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            customBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (bookTime && bookTime.length > 0) {
            console.log('book time --> durations');
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            bookTime.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (tempBreak && tempBreak.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            tempBreak.forEach((val) => {
              if (available) {
                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot

                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          } else if (classTime && classTime.length > 0) {
            let available = true;
            const newStartTime = moment(start_t, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(end_t, ['h:mm A']).format('HH:mm');

            classTime.forEach((val) => {
              if (available) {
                console.log('start_t', start_t, 'end_t', newEndTime);

                const existingStartTime = moment(val.start_time, ['h:mm A']).format('HH:mm');
                const existingEndTime = moment(val.end_time, ['h:mm A']).format('HH:mm');

                // Check if the new time slot overlaps with the existing slot
                if (
                  (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                  (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                  (newStartTime > existingStartTime && newEndTime < existingEndTime) // complete in
                ) {
                  available = false;
                }
              }
            });

            if (!available) {
              status = 'UnAvailable';
              color_code = 'red';
            }
          }
        } else {
          status = 'UnAvailable';
          color_code = 'red';
        }
        arr[payload.index].status = status;
        arr[payload.index].color_code = color_code;
        state.availabilityList = arr;
      } else if (payload?.check === 'addChkSession') {
        let previous = null;
        const newArr = arr.map((val, index) => {
          const obj = { ...val };

          if (!previous) {
            previous = obj;
            obj.status = 'Available';
            obj.color_code = '#168949';
            return obj;
          } else {
            if (obj.date === previous.date) {
              const previousEndTime = moment(previous.endTime, ['h:mm A']).format('HH:mm');
              const currentStartTime = moment(obj.startTime, ['h:mm A']).format('HH:mm');
              console.log('previousEndTime', previousEndTime)

              if (previousEndTime > currentStartTime) {
                obj.startTime = previousEndTime;
                // obj.color_code = 'red';
              } else {
                obj.status = 'Available';
                obj.color_code = '#168949';
              }
            } else {
              obj.status = 'Available';
              obj.color_code = '#168949';
            }
            previous = obj;
            return obj;
          }
        });
        state.availabilityList = newArr;
      } else if (payload?.check === 'chkSession') {
        const chckObj = arr[payload.index];
        const newArr = arr.map((val, idx) => {
          const obj = { ...val };

          if (idx !== payload.index) {
            if (obj.date === chckObj.date) {
              const newStartTime = moment(chckObj.startTime, ['h:mm A']).format('HH:mm');
              const newEndTime = moment(chckObj.endTime, ['h:mm A']).format('HH:mm');
              const existingStartTime = moment(obj.startTime, ['h:mm A']).format('HH:mm');
              const existingEndTime = moment(obj.endTime, ['h:mm A']).format('HH:mm');

              if (
                (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps
                (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Encompasses
                (newStartTime > existingStartTime && newEndTime < existingEndTime)
              ) {
                obj.status = 'Unavailable';
                obj.color_code = 'red';
              } else {
                obj.status = 'Available';
                obj.color_code = '#168949';
              }
            }
          }
          return obj;

          // if (!previous) {
          //   previous = obj;
          //   obj.status = 'Available';
          //   obj.color_code = '#168949';
          //   return obj;
          // } else {
          //   if (obj.date === previous.date) {
          //     const previousEndTime = moment(previous.endTime, ['h:mm A']).format('HH:mm');
          //     const currentStartTime = moment(obj.startTime, ['h:mm A']).format('HH:mm');

          //     if (previousEndTime > currentStartTime) {
          //       obj.status = 'Unavailable';
          //       obj.color_code = 'red';
          //     } else {
          //       obj.status = 'Available';
          //       obj.color_code = '#168949';
          //     }
          //   } else {
          //     obj.status = 'Available';
          //     obj.color_code = '#168949';
          //   }
          //   previous = obj;
          //   return obj;
          // }
        });
        state.availabilityList = newArr;
      } else if (payload?.check === 'newList') {
        const value = payload.newValue;

        const { status, color_code } = checkStatusTable(payload, arr);

        state.availabilityList = [...(arr || []), { ...value, status, color_code }];
      } else if (payload?.check === 'removeAll') {
        state.availabilityList = [];
      }
    },

    handleAvailability: (state, { payload }) => {
      var arr = [...state.availabilityList];
      if (payload?.check === 'doc') {
        arr[payload.index].selectedDoc = payload?.newValue;
        state.availabilityList = arr;
      } else if (payload?.check === 'date') {
        arr[payload.index].date = payload.newValue;
      } else if (payload?.check === 'singleTableTime') {
        arr[payload.index].start_time = payload.newValue;

        var totalSeconds = toSeconds(payload.newValue?.start_time);
        var durationSeconds = toSeconds(`00:${payload.duration}`);
        var newSeconds = totalSeconds + durationSeconds;
        var endTime = toHoursAndMinutes(newSeconds);

        arr[payload.index].end_time = endTime;
        arr[payload.index].status = 'Available';
        arr[payload.index].color_code = '#168949';
        state.availabilityList = arr;
      } else if (payload?.check === 'timeList') {
        var newArr = [];
        var t1 = toSeconds(payload?.doctor?.roster?.start_time);
        var t2 = toSeconds(payload?.doctor?.roster?.end_time);
        var minsPerRows = Number(5) * 60;
        var checkDurationDisable = t2 - Number(payload.duration) * 60;

        var mainStartTime = {
          start_time: payload?.startTime?.start_time,
          status: payload?.startTime?.status,
        };
        var mainEndTime = payload?.endTime;

        if (!payload?.doctor?.roster?.break_time) mainStartTime.status = true;
        else if (!payload?.doctor?.roster) mainStartTime.status = true;
        else {
          for (t1; t1 < t2; t1 = t1 + minsPerRows) {
            var t1Time = toHoursAndMinutes(t1);

            var newObj = {
              start_time: t1Time?.slice(0, 5),
              status: false,
            };
            if (payload?.doctor?.roster?.available_status) {
              if (t1 > checkDurationDisable) {
                newObj.status = true;
              }
              payload?.doctor?.break_time?.map((breakTime) => {
                if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                  newObj.status = true;
                  if (t1 === toSeconds(mainStartTime?.start_time)) {
                    mainStartTime.status = true;
                  }
                }
              });
            } else {
              newObj.status = true;
              mainStartTime.status = true;
            }
            newArr.push(newObj);
          }
        }

        arr[payload.index].start_time = newArr[0];
        arr[payload.index].end_time = mainStartTime.status || newArr?.length === 0 ? '' : mainEndTime;
        arr[payload.index].status = mainStartTime.status || newArr?.length === 0 ? 'UnAvailable' : 'Available';
        arr[payload.index].color_code = mainStartTime.status || newArr?.length === 0 ? 'red' : '#168949';
        arr[payload.index].timeList = newArr;
      } else if (payload?.check === 'newList') {
        var arr = [];
        var checkDate = '';
        var checkEndTime = '';
        console.log({ payload });
        var mainStartTime = {
          start_time: payload?.startTime,
          status: false,
        };

        payload?.newValue?.map((item) => {
          var newArr = [];
          var t1 = toSeconds(item?.roster_info?.roster?.start_time);
          var t2 = toSeconds(item?.roster_info?.roster?.end_time);
          var minsPerRows = Number(5) * 60;
          var checkDurationDisable = t2 - Number(payload.duration) * 60;

          var mainEndTime = payload?.endTime;

          // if (!item?.roster_info?.break_time) mainStartTime.status = true;
          // else if (!item?.roster_info) mainStartTime.status = true;
          // else {
          for (t1; t1 < t2; t1 = t1 + minsPerRows) {
            var t1Time = toHoursAndMinutes(t1);

            var newObj = {
              start_time: t1Time?.slice(0, 5),
              status: false,
            };

            if (item?.roster_info?.roster?.available_status) {
              if (t1 > checkDurationDisable) {
                newObj.status = true;
              }
              item?.roster_info?.break_time?.map((breakTime) => {
                if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                  newObj.status = true;
                  if (t1 === toSeconds(mainStartTime?.start_time)) {
                    mainStartTime.status = true;
                    // console.log('1');
                  }
                }
              });
            } else {
              newObj.status = true;
              mainStartTime.status = true;
            }
            newArr.push(newObj);
          }

          if (item?.date === checkDate) {
            var totalSeconds = toSeconds(checkEndTime);
            var durationSeconds = toSeconds(`00:${payload.duration}`);
            var newSeconds1 = totalSeconds + durationSeconds;
            var newEndTime = toHoursAndMinutes(newSeconds1);
            var timeListLastIndex = toSeconds(newArr[newArr?.length - 1]?.start_time);

            if (newSeconds1 > timeListLastIndex) {
              mainStartTime.status = true;
            } else {
              mainStartTime.start_time = checkEndTime?.slice(0, 5);
              var checkListForStatus = newArr?.find((i) => toSeconds(i?.start_time) === totalSeconds);
              mainStartTime.status = checkListForStatus?.status;
              mainEndTime = newEndTime;
              checkEndTime = newEndTime;
            }
          } else {
            checkDate = item?.date;
            checkEndTime = payload?.endTime;
          }

          arr.push({
            selectedDoc: payload.doctor,
            date: item?.date,
            start_time: mainStartTime.status ? null : mainStartTime,
            duration: payload?.duration,
            end_time: mainStartTime.status ? '' : mainEndTime,
            status: mainStartTime.status ? 'UnAvailable' : 'Available',
            color_code: mainStartTime.status ? 'red' : '#168949',
            docList: state.bulkDoctorList,
            timeList: newArr,
          });
        });

        state.availabilityList = arr;
      } else if (payload?.check === 'updateNewList') {
        var arr = [];
        var checkDate = '';
        var checkEndTime = '';

        payload?.newValue?.map((item) => {
          var newArr = [];
          var doctorInfo = item?.staff_information;
          var t1 = toSeconds(doctorInfo?.roster_info?.roster?.start_time);
          var t2 = toSeconds(doctorInfo?.roster_info?.roster?.end_time);
          var minsPerRows = Number(5) * 60;
          var checkDurationDisable = t2 - Number(payload.duration) * 60;

          var mainStartTime = {
            start_time: item?.start_time,
            status: item?.status === 'Available' ? false : true,
          };
          var mainEndTime = item?.end_time;

          if (!doctorInfo?.roster_info?.break_time) mainStartTime.status = true;
          else if (!doctorInfo?.roster_info) mainStartTime.status = true;
          else {
            console.log(doctorInfo?.roster_info);
            for (t1; t1 < t2; t1 = t1 + minsPerRows) {
              var t1Time = toHoursAndMinutes(t1);

              var newObj = {
                start_time: t1Time?.slice(0, 5),
                status: false,
              };

              if (doctorInfo?.roster_info?.roster?.available_status) {
                if (t1 > checkDurationDisable) {
                  newObj.status = true;
                }
                doctorInfo?.roster_info?.break_time?.map((breakTime) => {
                  if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                    newObj.status = true;
                    if (t1 === toSeconds(mainStartTime?.start_time)) {
                      mainStartTime.status = true;
                      // console.log('1');
                    }
                  }
                });
              } else {
                newObj.status = true;
                mainStartTime.status = true;
              }
              newArr.push(newObj);
            }
            if (item?.date === checkDate) {
              var totalSeconds = toSeconds(checkEndTime) || '';
              var durationSeconds = toSeconds(`00:${item?.duration}`) || '';
              var newSeconds1 = totalSeconds + durationSeconds;
              var newEndTime = toHoursAndMinutes(newSeconds1) || '';
              var timeListLastIndex = toSeconds(newArr[newArr?.length - 1]?.start_time);
              // console.log({ date: item?.date, checkDate, checkEndTime, newSeconds1, timeListLastIndex });

              if (newSeconds1 > timeListLastIndex) {
                mainStartTime.status = true;
                // console.log('2');
              } else {
                mainStartTime.start_time = checkEndTime?.slice(0, 5);
                var checkListForStatus = newArr?.find((i) => toSeconds(i?.start_time) === totalSeconds);
                mainStartTime.status = checkListForStatus?.status ? true : false;
                mainEndTime = newEndTime;
                checkEndTime = newEndTime;
                // console.log('3');
              }
            } else {
              checkDate = item?.date;
              checkEndTime = item?.end_time;
              // console.log('4');
            }
          }

          // console.log(mainStartTime);

          arr.push({
            selectedDoc: doctorInfo,
            date: item?.date,
            start_time: mainStartTime.status ? null : mainStartTime,
            duration: item?.duration,
            end_time: mainStartTime.status ? '' : mainEndTime,
            status: item?.status,
            status: mainStartTime.status ? 'UnAvailable' : 'Available',
            color_code: mainStartTime.status ? 'red' : '#168949',
            docList: state.bulkDoctorList,
            timeList: newArr,
          });
        });

        state.availabilityList = arr;
      } else if (payload?.check === 'empty') {
        state.availabilityList = [];
      }
    },
    handleWeekDays: (state, { payload }) => {
      var arr = [...state.weekDaysList];
      arr?.map((item, index) => {
        if (item.day === payload?.selected) {
          arr[index].status = payload?.newValue;
        }
      });
      state.weekDaysList = arr;
    },
    handleEmptyBulkModal: (state, action) => {
      var arr = [...state.weekDaysList];
      arr?.map((item) => {
        item.status = false;
      });
      state.weekDaysList = arr;
      state.availabilityList = [];
    },
  },
  extraReducers: {
    ['bulkApt/GetPendingBulkApts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkAppoinmentList = data;
      }
    },
    ['bulkApt/GetCompletedBulkApts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkAppoinmentList = data;
      }
    },
    ['bulkApt/CreateBulkAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePendingBulk = data?.data;
      }
    },
    ['bulkApt/CheckAvailability/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
      }
    },
    ['bulkApt/GetBulkDoctors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkDoctorList = data?.data;
      }
    },
    ['bulkApt/BulkSingleDoctor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.bulkDoctorList = data?.data;
      }
    },
    ['bulkApt/AddBulkAppointment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['bulkApt/BulkSlotTime/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.bulkSlotTimeList = data?.data;
      }
    },
    ['bulkApt/ViewBulkAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCompletedBulk = data?.data;
      }
    },
    ['bulkApt/GetBulkBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkBUList = data?.data;
      }
    },
    ['bulkApt/CalendarStaffBlkAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarStaffBlkAptList = data?.data;
      }
    },
    ['bulkApt/GetBulkSpecialitySubSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkSpecialityList = data?.data;
      }
    },
    ['bulkApt/GetSingleBulkApt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePendingBulk = data?.data;
      }
    },
    ['bulkApt/UpdateBulkApt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleSpSubspDocList,
  handleWeekDays,
  handleEmptyBulkModal,
  handleBulkData,
  handleAvailability,
  handleFiltersBulkApt,
  handleCompleteFiltersBulkApt,
  handleCompleteResetFilters,
  handleResetFilters,
  handleTableDoc,
  handleTableChange,
  handleBulkTimeList,
} = BulkAppointmentSlice.actions;

export default BulkAppointmentSlice.reducer;
