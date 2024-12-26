import { createSlice, current } from '@reduxjs/toolkit';
import { map } from 'jquery';
import moment from 'moment';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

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
    apptServiceTypeListBulk: [],
    apptStatusListBulk: [],
    singleCompletedBulk: {},
    tableDocValue: {},
    createSelectedItem: null,
    mainDoctorRoster: null,
    filtersBulkApt: {
      patient_id: '',
      start_date: '',
      end_date: '',
      insurance_id: '',
      credit_id: '',
      so_number: '',
      bill_type: 'Choose',
      performa_number: '',
      invoice_number: '',
      approval_number: '',
    },
    filtersCompleteBulkApt: {
      patient_id: '',
      start_date: '',
      end_date: '',
      insurance_id: '',
      credit_id: '',
      so_number: '',
      bill_type: 'Choose',
      performa_number: '',
      invoice_number: '',
      approval_number: '',
    },
    patientList: [],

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
    creatBulkObj: null,
  },
  reducers: {
    handleCreateBulkPendingSelectedItem: (state, { payload }) => {
      state.createSelectedItem = payload;
    },
    handleCompleteFiltersBulkApt: (state, { payload }) => {
      state.filtersCompleteBulkApt[payload.check] = payload.value;
    },
    handleMainDoctorRoster: (state, { payload }) => {
      state.mainDoctorRoster = payload;
    },
    handleCompleteResetFilters: (state, _) => {
      state.filtersCompleteBulkApt = {
        patient_id: '',
        start_date: '',
        end_date: '',
        insurance_id: '',
        credit_id: '',
        so_number: '',
        bill_type: 'Choose',
        performa_number: '',
        invoice_number: '',
        approval_number: '',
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
        bill_type: 'Choose',
        performa_number: '',
        invoice_number: '',
        approval_number: '',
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
        arr[payload.index].roster_info = payload?.slots?.roster_info;
        arr[payload.index].speciality = payload?.slots?.data[0];
        arr[payload.index].specialityList = payload?.data;

        const roster = payload?.slots?.roster_info?.roster;
        const classTime = payload?.slots?.roster_info?.class_time;
        const customBreak = payload?.slots?.roster_info?.custom_break;
        const bookTime = payload?.slots?.roster_info?.book_time;
        const tempBreak = payload?.slots?.roster_info?.temp_break;
        const existingTime = arr.filter((val, i) => {
          if (
            i !== payload.index &&
            moment(val.date).format('DD-MM-YYYY') === moment(arr[payload.index].date).format('DD-MM-YYYY') &&
            Number(payload.newValue.id) === Number(val.doctor.id)
          ) {
            return {
              start_time: val.startTime,
              end_time: val.endTime,
            };
          }
        });

        const startTime = moment(arr[payload.index].startTime, 'hh:mm A').format('HH:mm');

        const endTime = moment(moment(arr[payload.index].startTime, ['h:mm A']).format('HH:mm'), 'HH:mm')
          .add(arr[payload.index].duration, 'minutes')
          .format('hh:mm A');

        arr[payload.index].endTime = endTime;

        const checkMainArr = [
          ...(classTime && classTime?.length > 0 ? classTime : []),
          ...(customBreak && customBreak?.length > 0 ? customBreak : []),
          ...(tempBreak && tempBreak?.length > 0 ? tempBreak : []),
          ...(bookTime && bookTime?.length > 0 ? bookTime.filter(({ id }) => id !== arr[payload.index].id) : []),
          ...(existingTime && existingTime?.length > 0 ? existingTime : []),
        ];

        if (roster?.available_status) {
          const isTrue = checkBulkTime(checkMainArr, startTime, endTime);

          if (isTrue) {
            arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
          } else {
            if (checkBulkRosterTime(roster, startTime, endTime)) {
              arr[payload.index] = {
                ...arr[payload.index],
                status: 'Available',
                color_code: '#168949',
              };
            } else {
              arr[payload.index] = {
                ...arr[payload.index],
                status: 'UnAvailable',
                color_code: 'red',
              };
            }
          }
        } else {
          arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
        }

        state.availabilityList = arr;
      } else if (payload?.check === 'date') {
        arr[payload.index].date = payload.newValue;
        arr[payload.index].roster_info = payload?.slots?.roster_info;

        const roster = payload?.slots?.roster_info?.roster;
        const classTime = payload?.slots?.roster_info?.class_time;
        const customBreak = payload?.slots?.roster_info?.custom_break;
        const bookTime = payload?.slots?.roster_info?.book_time;
        const tempBreak = payload?.slots?.roster_info?.temp_break;
        const startTime = moment(arr[payload.index].startTime, 'hh:mm A').format('HH:mm');
        const endTime = moment(startTime, 'HH:mm').add(arr[payload.index].duration, 'minutes').format('hh:mm A');
        arr[payload.index].endTime = endTime;

        const checkMainArr = [
          ...(classTime && classTime?.length > 0 ? classTime : []),
          ...(customBreak && customBreak?.length > 0 ? customBreak : []),
          ...(tempBreak && tempBreak?.length > 0 ? tempBreak : []),
          ...(bookTime && bookTime?.length > 0 ? bookTime.filter(({ id }) => id !== arr[payload.index].id) : []),
        ];
        console.log({ checkMainArr });

        if (roster?.available_status) {
          const isTrue = checkBulkTime(checkMainArr, startTime, endTime);
          console.log({ isTrue });
          if (isTrue) {
            arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
          } else {
            const date = moment(payload.newValue).format('DD-MM-YYYY');
            const sTime = arr[payload.index].startTime;
            const eTime = arr[payload.index].endTime;
            const isInvalid = arr.some((item, index) => {
              if (
                payload.index === index ||
                Number(arr[payload.index].doctor.id) !== Number(item.doctor.id) ||
                Number(arr[payload.index].speciality.id) !== Number(item.speciality.id)
              ) {
                return false;
              }
              if (
                date === moment(item.date).format('DD-MM-YYYY') &&
                sTime === item.startTime &&
                eTime === item.endTime
              ) {
                return true;
              }
              return false;
            });

            if (isInvalid) {
              console.log('come here 4');
              arr[payload.index] = {
                ...arr[payload.index],
                status: 'UnAvailable',
                color_code: 'red',
              };
            } else {
              if (checkBulkRosterTime(roster, startTime, endTime)) {
                console.log('come here 6');

                arr[payload.index] = {
                  ...arr[payload.index],
                  status: 'Available',
                  color_code: '#168949',
                };
              } else {
                console.log('come here 7');
                arr[payload.index] = {
                  ...arr[payload.index],
                  status: 'UnAvailable',
                  color_code: 'red',
                };
              }
            }
          }
        } else {
          console.log('come here 8');
          arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
        }

        state.availabilityList = arr;
      } else if (payload?.check === 'startTime') {
        arr[payload.index].startTime = payload.newValue;
        const startTime = moment(payload.newValue, 'hh:mm A').format('HH:mm');
        const duration = Number(arr[payload.index].duration);
        const endTime = moment(startTime, 'HH:mm').add(duration, 'minutes').format('hh:mm A');

        arr[payload.index].endTime = endTime;

        const roster = arr[payload.index]?.roster_info?.roster;
        const classTime = arr[payload.index]?.roster_info?.class_time;
        const customBreak = arr[payload.index]?.roster_info?.custom_break;
        const tempBreak = arr[payload.index]?.roster_info?.temp_break;
        const bookTime = arr[payload.index]?.roster_info?.book_time;
        const existingTime = arr.filter((val, i) => {
          if (
            i !== payload.index &&
            moment(val.date).format('DD-MM-YYYY') === moment(arr[payload.index].date).format('DD-MM-YYYY') &&
            Number(arr[payload.index].doctor.id) === Number(val.doctor.id)
          ) {
            return {
              start_time: val.startTime,
              end_time: val.endTime,
            };
          }
        });

        const checkMainArr = [
          ...(classTime && classTime?.length > 0 ? classTime : []),
          ...(customBreak && customBreak?.length > 0 ? customBreak : []),
          ...(tempBreak && tempBreak?.length > 0 ? tempBreak : []),
          ...(bookTime && bookTime?.length > 0 ? bookTime.filter(({ id }) => id !== arr[payload.index].id) : []),
          ...(existingTime && existingTime?.length > 0 ? existingTime : []),
        ];

        if (roster?.available_status) {
          const isTrue = checkBulkTime(checkMainArr, payload.newValue, endTime);
          if (isTrue) {
            arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
          } else {
            if (checkBulkRosterTime(roster, startTime, endTime)) {
              arr[payload.index] = {
                ...arr[payload.index],
                status: 'Available',
                color_code: '#168949',
              };
            } else {
              arr[payload.index] = {
                ...arr[payload.index],
                status: 'UnAvailable',
                color_code: 'red',
              };
            }
          }
        } else {
          arr[payload.index] = { ...arr[payload.index], status: 'UnAvailable', color_code: 'red' };
        }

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
      } else if (payload?.check === 'appointment_status') {
        arr[payload.index].appointment_status = payload.newValue;
        state.availabilityList = arr;
      } else if (payload?.check === 'appointment_status_all') {
        arr[payload.index].appointment_status = payload.newValue;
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
              console.log('previousEndTime', previousEndTime, 'currentStartTime', currentStartTime);
              if (previousEndTime > currentStartTime) {
                obj.startTime = previous.endTime;
              } else {
                console.log('come else -->');
                obj.status = 'Available';
                obj.color_code = '#168949';
              }
              console.log('come iff-=----', obj);
            } else {
              obj.status = 'Available';
              obj.color_code = '#168949';
            }
            previous = obj;
            return obj;
          }
        });
        state.availabilityList = newArr;
      } else if (payload?.check === 'chkSession1') {
        const chckObj = arr[payload.index];
        console.log('payload.index', payload.index);

        const newArr = arr.map((val, idx) => {
          const obj = { ...val };

          if (obj.date === chckObj.date && idx !== payload.index) {
            const newStartTime = moment(chckObj.startTime, ['h:mm A']).format('HH:mm');
            const newEndTime = moment(chckObj.endTime, ['h:mm A']).format('HH:mm');
            const existingStartTime = moment(obj.startTime, ['h:mm A']).format('HH:mm');
            const existingEndTime = moment(obj.endTime, ['h:mm A']).format('HH:mm');

            if (
              (newStartTime < existingEndTime && newEndTime > existingStartTime) || // Overlaps with any part
              (newStartTime <= existingStartTime && newEndTime >= existingEndTime) || // Completely covers
              (newStartTime >= existingStartTime && newEndTime <= existingEndTime) // Inside existing slot
            ) {
              chckObj.status = 'Unavailable';
              chckObj.color_code = 'red';
            } else {
              chckObj.status = 'Available';
              chckObj.color_code = '#168949';
            }
          }
          return obj;
        });

        state.availabilityList = arr;
      } else if (payload?.check === 'newList') {
        state.availabilityList = bulkAvailabilityCheck({
          state,
          data: payload.newValue.data,
          startTime: payload.newValue.startTime,
          endTime: payload.newValue.endTime,
          duration: payload.newValue.duration,
          doctor: payload.newValue.doctor,
          speciality: payload.newValue.speciality,
          specialityList: payload.newValue.specialityList,
          appointment_status: payload.newValue.appointment_status,
          isFromEdit: payload.newValue.isFromEdit,
          isAddNew: true,
        });
      } else if (payload?.check === 'updateList') {
        const row = UpdateBulkAvailabilityCheck({
          item: payload.newValue.item,
          startTime: payload.newValue.startTime,
          endTime: payload.newValue.endTime,
          duration: payload.newValue.duration,
          doctor: payload.newValue.doctor,
          speciality: payload.newValue.speciality,
          specialityList: payload.newValue.specialityList,
          isAddNew: true,
        });
        state.availabilityList.push(row);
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
      if (payload.check === 'empty') {
        state.weekDaysList?.map((item) => {
          item.status = false;
          return item;
        });
      } else {
        var arr = [...state.weekDaysList];
        arr?.map((item, index) => {
          if (item.day === payload?.selected) {
            arr[index].status = payload?.newValue;
          }
        });
        state.weekDaysList = arr;
      }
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
    ['bulkApt/CalendarBulkPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientList = data?.data;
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

    ['bulkApt/GetApptServiceTypeBulk/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptServiceTypeListBulk = data?.data;
      }
    },
    ['bulkApt/GetBulkAttendances/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
      }
    },
    ['bulkApt/SubmitBulkAttendances/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['bulkApt/GetApptStatusBulk/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptStatusListBulk = data?.data;
      }
    },
  },
});

export const {
  handleMainDoctorRoster,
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
  handleCreateBulkPendingSelectedItem,
  handleTableChange,
  handleBulkTimeList,
} = BulkAppointmentSlice.actions;

export default BulkAppointmentSlice.reducer;

const checkBulkRosterTime = (rosterObj, s_time, e_time) => {
  var s1 = moment(s_time, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(e_time, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');

  const sTime = moment(rosterObj?.start_time, 'HH:mm');
  const eTime = moment(rosterObj?.end_time, 'HH:mm');
  const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
  const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
  const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
  const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
  return isStart || isEnd || isStart1 || isEnd1;
};
const checkBulkTime = (breakList, sTime, eTime) => {
  var s1 = moment(sTime, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(eTime, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');

  const isBlock = breakList?.find((i) => {
    const sTime = moment(i?.start_time || i?.startTime, 'HH:mm');
    const eTime = moment(i?.end_time || i?.endTime, 'HH:mm');
    const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
    const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
    const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
    const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
    return isStart || isEnd || isStart1 || isEnd1;
  });
  return isBlock;
};

const bulkAvailabilityCheck = ({
  data,
  startTime: sTime,
  endTime: eTime,
  doctor,
  speciality,
  duration,
  specialityList,
  appointment_status,
  isFromEdit,
  state,
}) => {
  let startTime = '';
  let endTime = '';

  var newRecurrArr = [];
  let prevObj = null;
  data?.map((item, index) => {
    var newList = [];
    if (item?.roster_info) {
      newList = [
        ...item?.roster_info?.temp_break,
        ...item?.roster_info?.book_time,
        ...item?.roster_info?.custom_break,
        ...item?.roster_info?.class_time,
      ];
    }

    if (item?.roster_info?.roster?.available_status) {
      if (prevObj) {
        if (prevObj.date === item.date) {
          let value = { ...item };
          startTime = prevObj.endTime || eTime;
          endTime = moment(prevObj.endTime || eTime, 'hh:mm A')
            .add(duration, 'minutes')
            .format('hh:mm A');
          value.startTime = prevObj.endTime || eTime;
          value.endTime = moment(prevObj.endTime || eTime, 'hh:mm A')
            .add(duration, 'minutes')
            .format('hh:mm A');
          prevObj = value;
        } else {
          startTime = sTime;
          endTime = eTime;
          prevObj = item;
        }
      } else {
        startTime = sTime;
        endTime = eTime;
        prevObj = item;
      }
      var isTrue = checkBulkTime(newList, startTime, endTime);

      if (isTrue) {
        newRecurrArr.push({
          ...item,
          ...{
            doctor,
            duration,
            specialityList,
            speciality,
            appointment_status: Boolean(
              state.singleCompletedBulk.bulkApppoinent[index] &&
                state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
            )
              ? state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
              : appointment_status,
          },
          startTime: startTime,
          endTime: endTime,
          status: 'UnAvailable',
          color_code: 'red',
        });
      } else {
        if (checkBulkRosterTime(item?.roster_info?.roster, startTime, endTime)) {
          newRecurrArr.push({
            ...item,
            ...{
              doctor,
              duration,
              specialityList,
              speciality,
              appointment_status: Boolean(
                state.singleCompletedBulk.bulkApppoinent[index] &&
                  state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
              )
                ? state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
                : appointment_status,
            },
            startTime: startTime,
            endTime: endTime,
            status: 'Available',
            color_code: '#168949',
          });
        } else {
          newRecurrArr.push({
            ...item,
            ...{
              doctor,
              duration,
              specialityList,
              speciality,
              appointment_status: Boolean(
                state.singleCompletedBulk.bulkApppoinent[index] &&
                  state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
              )
                ? state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
                : appointment_status,
            },
            startTime: startTime,
            endTime: endTime,
            status: 'UnAvailable',
            color_code: 'red',
          });
        }
      }
    } else {
      newRecurrArr.push({
        ...item,
        ...{
          doctor,
          duration,
          specialityList,
          speciality,
          appointment_status: Boolean(
            state.singleCompletedBulk.bulkApppoinent[index] &&
              state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
          )
            ? state.singleCompletedBulk.bulkApppoinent[index]?.bulk_status_information
            : appointment_status,
        },
        startTime: startTime,
        endTime: endTime,
        status: 'UnAvailable',
        color_code: 'red',
      });
    }
  });
  return newRecurrArr;
};

const UpdateBulkAvailabilityCheck = ({ item, startTime, endTime, doctor, speciality, duration, specialityList }) => {
  var newRecurrObj = null;

  // data?.map((item) => {
  var newList = [];
  if (item?.roster_info) {
    newList = [
      ...(item?.roster_info?.temp_break.length > 0 ? item?.roster_info?.temp_break : []),
      ...(item?.roster_info?.book_time.length > 0
        ? item?.roster_info?.book_time.filter(({ id }) => id !== item.id)
        : []),
      ...(item?.roster_info?.custom_break.length > 0 ? item?.roster_info?.custom_break : []),
      ...(item?.roster_info?.class_time.length > 0 ? item?.roster_info?.class_time : []),
    ];
  }

  if (item?.roster_info?.roster?.available_status) {
    var isTrue = checkBulkTime(newList, startTime, endTime);

    if (isTrue) {
      newRecurrObj = {
        ...item,
        ...{ doctor, duration, specialityList, speciality },
        startTime: startTime,
        endTime: endTime,
        status: 'UnAvailable',
        color_code: 'red',
      };
    } else {
      if (checkBulkRosterTime(item?.roster_info?.roster, startTime, endTime)) {
        newRecurrObj = {
          ...item,
          ...{ doctor, duration, specialityList, speciality },
          startTime: startTime,
          endTime: endTime,
          status: 'Available',
          color_code: '#168949',
        };
      } else {
        newRecurrObj = {
          ...item,
          ...{ doctor, duration, specialityList, speciality },
          startTime: startTime,
          endTime: endTime,
          status: 'UnAvailable',
          color_code: 'red',
        };
      }
    }
  } else {
    newRecurrObj = {
      ...item,
      ...{ doctor, duration, specialityList, speciality },
      startTime: startTime,
      endTime: endTime,
      status: 'UnAvailable',
      color_code: 'red',
    };
  }
  // });
  return newRecurrObj;
};
