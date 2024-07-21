import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import AddBoxIcon from '@mui/icons-material/AddBox';
import {
  AddBulkAppointment,
  CheckAvailability,
  CreateBulkAppointment,
  GetBulkBusinessUnit,
  GetBulkDoctors,
  GetBulkSpecialitySubSp,
  GetCreateBulkAppointment,
  UpdateBulkApt,
  ViewBulkAppointment,
} from '../../config/BulkAppointmentApi';
import {
  handleAvailability,
  handleBulkData,
  handleBulkTimeList,
  handleEmptyBulkModal,
  handleSpSubspDocList,
  handleTableChange,
  handleTableDoc,
  handleWeekDays,
} from '../../config/BulkAppointmentSlice';
import { toast } from 'react-toastify';
import { getDateFormate, getToday, toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import BulkDoubleCheck from '../../components/BulkDoubleCheck';
import BulkAvailabilityTable from '../../components/BulkAvailabilityTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const isFloat = (n) => Number(n) === n && n % 1 !== 0;

const UpdateBulkApptModal = ({ selectedItem, fetchList, setIsOpen, isOpen }) => {
  const dispatch = useDispatch();

  const { control, setValue, watch, reset, getValues } = useForm({
    defaultValues: {
      business_unit: null,
      speciality_id: null,
      sub_specialty_id: null,
      staff_id: null,
      date: getToday(),
      session_per_day: 1,
      session_interval: 'Day',
      duration: '',
      start_time: '',
      expiry_date: null,
    },
  });
  const {
    singleCompletedBulk,
    bulkSlotTimeList,
    weekDaysList,
    availabilityList,
    bulkBUList,
    bulkSpecialityList,
    bulkSubSpecialityList,
    bulkDoctorList,
  } = useSelector((state) => state.BulkAppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(availabilityList);

  const { apptFilterObj, calSlotObj, selectedDay, viewTypem, calendarStaffList, calendarSpList } = useSelector(
    (state) => state.ApptCalendarSlice
  );

  const maxExpiryDate = new Date(
    Math.max(
      ...availabilityList.map((element) => {
        return new Date(element.date);
      })
    )
  );

  const [isConfirm, setIsConfirm] = useState(0);

  const [durationList, setDurationList] = useState([]);
  const [aptData, setAptData] = useState();

  const numberOfSessionsList = Array.from(
    { length: selectedItem?.quantity >= 5 ? selectedItem?.quantity : 5 },
    (_, i) => i + 1
  );

  const handleDurationList = (selectedDuration) => {
    let arr = [];
    for (var i = 0; i <= selectedDuration; i++) {
      if (i % 15 == 0) {
        if (i === 0) {
          arr.push(15);
        } else {
          let newDuration = parseInt(selectedDuration) / i;
          let newQty =
            (Number(singleCompletedBulk?.quantity) - Number(singleCompletedBulk?.credit_note_qty)) * newDuration;
          if (i !== 15 && !isFloat(newQty)) {
            arr.push(i);
          }
        }
      }
    }
    setDurationList(arr);
  };

  const handleBulkBU = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
    setValue('duration', '');
    setValue('start_time', '');
    dispatch(GetBulkSpecialitySubSp(newValue?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var spData = data?.data[0];
          dispatch(
            handleSpSubspDocList({
              check: 'add',
            })
          );
          setValue('speciality_id', spData?.speciality_id);
          setValue('sub_specialty_id', spData?.sub_specialities[0]);
          dispatch(handleTableDoc(spData?.sub_specialities[0]?.doctorInfo[0]));

          dispatch(
            GetBulkDoctors({
              business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
              sub_speciality_id: spData?.sub_specialities[0]?.id,
              appointment_date: getDateFormate(watch('date')) || getDateFormate(getToday()),
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                // console.log('data?.data[0]', data?.data[0]);
                setValue('staff_id', data?.data[0]);
                dispatch(
                  handleBulkTimeList({
                    doctor: data?.data[0],
                    duration: watch('duration'),
                  })
                );
              }
            });
        }
      });
  };

  const handleBulkSp = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
    setValue('sub_specialty_id', newValue?.sub_specialities[0]);
    dispatch(
      handleBulkData({
        check: 'sp',
        data: newValue,
      })
    );
    dispatch(
      GetBulkDoctors({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        sub_speciality_id: newValue?.sub_specialities[0]?.id,
        appointment_date: getDateFormate(watch('date')) || getDateFormate(getToday()),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('staff_id', data?.data[0]);
          dispatch(
            handleBulkTimeList({
              doctor: data?.data[0],
              duration: watch('duration'),
            })
          );
        }
      });
  };

  const handleBulkSubSp = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
    dispatch(
      GetBulkDoctors({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        sub_speciality_id: newValue?.id,
        appointment_date: getDateFormate(watch('date')) || getDateFormate(getToday()),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('staff_id', data?.data[0]);
          dispatch(
            handleBulkTimeList({
              doctor: data?.data[0],
              duration: watch('duration'),
            })
          );
        }
      });
  };

  const handleBulkDate = (newValue) => {
    setValue('date', newValue);
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    dispatch(
      CalendarSpStaff({
        date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
        practitioner_id: watch('staff_id')?.id,
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data, success }) => {
        if (success) setValue('speciality_id', data.data[1] || '');
      });
  };

  const handleDuration = (newValue) => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    setValue('duration', newValue);
    var durationMinutes = watch('duration');
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleStartTime = (newValue) => {
    handleDuration(watch('duration'));
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
  };

  const handleSessionInterval = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
    if (newValue === 'Day') {
      weekDaysList?.map((item) => {
        dispatch(
          handleWeekDays({
            selected: item?.day,
            newValue: false,
          })
        );
      });
    } else if (newValue === 'Week') {
      weekDaysList?.map((item) => {
        dispatch(
          handleWeekDays({
            selected: item?.day,
            newValue: true,
          })
        );
      });
    }
  };

  const handleCheckAvailability = () => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );
    var arr = [];
    weekDaysList?.forEach((item) => {
      if (item?.status === true) arr.push(item?.day);
    });
    let newDuration = parseInt(singleCompletedBulk?.service_duration) / parseInt(watch('duration'));
    // let newQty = (Number(singleCompletedBulk?.quantity) - Number(singleCompletedBulk?.credit_note_qty)) * newDuration;

    const body = {
      business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
      session_per_day: watch('session_per_day') || 1,
      session_interval: watch('session_interval'),
      daysValues: arr,
      start_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()),
      end_date: '',
      // quantity: newQty,
      quantity: singleCompletedBulk?.quantity,
      no_of_session: singleCompletedBulk?.no_of_session,
      duration: watch('duration'),
      // start_time: watch('start_time')?.start_time,
      start_time: watch('start_time'),
      staff_id: watch('staff_id')?.id ? watch('staff_id')?.id : bulkDoctorList[0]?.id,
      sub_specialty_id: watch('sub_specialty_id')?.id || bulkSubSpecialityList[0]?.id,
    };
    // if (watch('start_time')?.start_time && watch('session_per_day') && watch('session_interval')) {

    if (
      watch('date') &&
      watch('start_time') &&
      watch('session_interval') &&
      watch('duration') &&
      watch('service_type')
    ) {
      dispatch(CheckAvailability(body))
        .unwrap()
        .then(({ data: { data: checkAvlData, success } }) => {
          if (!success) {
            return false;
          }

          dispatch(
            CalendarSpStaff({
              date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
              practitioner_id: watch('staff_id').id,
              allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                checkAvlData.length > 0 &&
                  checkAvlData.map((item) => {
                    return dispatch(
                      handleTableChange({
                        check: 'newList',
                        newValue: {
                          startTime: watch('start_time'),
                          endTime: watch('end_time'),
                          duration: watch('duration'),
                          doctor: watch('staff_id'),
                          speciality: watch('speciality_id'),
                          date: item?.date,
                          info: data,
                          checkAvlData: item,
                        },
                      })
                    );
                  });

                dispatch(
                  handleTableChange({
                    check: 'addChkSession',
                  })
                );
              }
            });
        });
    } else {
      toast.warning('please select all fields...!');
    }
  };

  const handleSaveBulk = () => {
    if (availabilityList.length === 0) {
      return toast.warn('Please check the availability');
    } else if (availabilityList.length > 0 && availabilityList.some((item) => item.status === 'UnAvailable')) {
      return toast.warn('Please check the availability and set it.');
    }
    setIsConfirm(isConfirm + 1);
    if (isConfirm === 2) {
      setIsConfirm(0);
      var arr = [];
      weekDaysList?.map((item) => {
        if (item?.status === true) {
          arr.push(item?.day);
        }
      });
      var bulkArr = availabilityList?.map((item) => {
        return {
          id: item?.id || '',
          practitioner_name: item?.doctor?.name,
          date: item?.date,
          start_time: item?.startTime,
          duration: item?.duration,
          end_time: item?.endTime,
          practitioner_id: item?.doctor?.id,
          status: item?.status,
          speciality_id: item?.id || '',
          sub_specialty_id: (item?.sub_specialities?.length > 0 && item?.sub_specialities[0]?.id) || '',
        };
      });

      const body = {
        // newAdded
        id: aptData?.id,
        so_order_id: singleCompletedBulk?.service_order_id,
        so_item_id: singleCompletedBulk?.service_information?.id,
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id, // taking from input
        daysValues: arr.join(','), // taking from input
        speciality_id: watch('speciality_id')?.id || '', // taking from input
        appointment_id: singleCompletedBulk?.appt_class_id || '', // confirmed
        sub_specialty_id:
          (watch('speciality_id')?.sub_specialities?.length > 0 && watch('speciality_id')?.sub_specialities[0]?.id) ||
          '', // taking from input
        patient_mrn: Number(singleCompletedBulk?.patient_information?.patient_mrn),
        patient_id: singleCompletedBulk?.patient_information?.patient_id || '',
        patient_type: watch('patient_type'), // taking from input
        staff_id: watch('staff_id')?.id || singleCompletedBulk?.practitioner_information?.id, // taking from input
        appointment_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()), // taking from input
        appointment_status: 'Scheduled', // need to sak
        session_per_day: String(watch('session_per_day')), // taking from input
        no_of_session: 1,
        session_interval: watch('session_interval'), // taking from input
        start_time: watch('start_time') ? moment(watch('start_time'), ['hh:mm A']).format('HH:mm') : '', // taking from input
        duration: watch('duration') || '0', // taking from input
        end_time: watch('end_time') ? moment(watch('end_time'), ['hh:mm A']).format('HH:mm') : '', // taking from input
        // visit_type: singleCompletedBulk?.appointment_information?.visit_type,
        visit_type: 'Standard',
        // appointment_type: singleCompletedBulk?.appointment_information?.appointment_type || '', // need to check
        appointment_type: 'New Appt' || '', // need to check
        consent_form: '',
        service_type: watch('service_type'),

        // sub_specialty_id: watch('sub_specialty_id')?.id || bulkSubSpecialityList[0]?.id,
        // patient_type: isInvoiceType(singleCompletedBulk?.invoice_type),
        // start_time: watch('start_time')?.start_time,
        reminder_profile: watch('reminder_profile'),
        // invoice_id: singleCompletedBulk?.appointment_information?.id,
        quantity: singleCompletedBulk?.quantity,
        // no_of_session: singleCompletedBulk?.no_of_session,
        service_id: singleCompletedBulk?.id,
        bulkApppoinent: bulkArr,
        primary_staff_id: selectedItem?.staff_id,
        expiry_date: watch('expiry_date') ? moment(watch('expiry_date')).format('DD MM YYYY') : '',
        // bulk_service_id: singleCompletedBulk?.id,
        // reference_id: singleCompletedBulk?.reference_id,
        // reference_section: singleCompletedBulk?.reference_section,
      };

      // 'UnAvailable' y phaly tha abi 'Unavailable' wala a raha.
      var statusObj = availabilityList?.find((item) => item?.status === 'UnAvailable');
      if (availabilityList?.length === 0) toast.error('Please Check Availability.');
      else if (statusObj?.status) toast.error('Please Check Doctor Availability.');
      else {
        // console.log('AddBulkAppointment', getValues());

        dispatch(UpdateBulkApt({ id: singleCompletedBulk?.id, aptObj: body }))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              fetchList();
              handleClose();
            }
          });
      }
    }
  };

  const handleClose = () => {
    dispatch(handleEmptyBulkModal());
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );

    setIsOpen(false);
  };

  const handleCreateBulk = () => {
    const { id, receipt_id, reference_id, service_order_id, invoice_id, patient_id, section } = selectedItem;

    dispatch(GetCreateBulkAppointment(id))
      .unwrap()
      .then(({ data }) => {
        setAptData(data?.data);
        let singleBulkData = data?.data;
        handleDurationList(singleBulkData?.service_information?.service_duration);
        setIsOpen(true);

        dispatch(GetBulkBusinessUnit(userData?.id))
          .unwrap()
          .then(({ data: { data } }) => {
            let buData = data[0]?.id;
            setValue('business_unit', data[0]);

            dispatch(GetBulkSpecialitySubSp(data[0]?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  dispatch(
                    handleSpSubspDocList({
                      spId: singleBulkData?.speciality_information?.id,
                      subSpId: singleBulkData?.sub_speciality_information?.id,
                    })
                  );

                  // console.log('singleBulkData', singleBulkData);

                  // func. to get doctor & time list
                  dispatch(
                    GetBulkDoctors({
                      business_unit_id: buData,
                      sub_speciality_id: singleBulkData?.sub_speciality_information?.id,
                      appointment_date: getDateFormate(getToday()),
                    })
                  )
                    .unwrap()
                    .then(({ data }) => {
                      if (data?.success) {
                        const index = data?.data?.findIndex((i) => i?.id === singleBulkData?.staff_information?.id);
                        dispatch(
                          handleBulkTimeList({
                            doctor: data?.data[index],
                            duration: singleBulkData?.service_duration,
                          })
                        );
                        setValue('staff_id', data?.data[index]);

                        dispatch(CalendarStaff())
                          .unwrap()
                          .then(({ data }) => {
                            if (data.success) {
                              dispatch(
                                CalendarSpStaff({
                                  date: watch('date')
                                    ? moment(watch('date')).format('DD-MM-YYYY')
                                    : moment().format('DD-MM-YYYY'),
                                  practitioner_id: data?.data[index]?.id,
                                  allow_multiple_appointments: data?.data[index]?.allow_multiple_appointments,
                                })
                              )
                                .unwrap()
                                .then(({ data, success }) => {
                                  if (success) setValue('speciality_id', data.data[1] || '');
                                });
                            }
                          });
                      }
                    });

                  setValue('speciality_id', {
                    id: singleBulkData?.speciality_information?.id,
                    speciality_name: singleBulkData?.speciality_information?.name,
                  });
                  setValue('sub_specialty_id', {
                    id: singleBulkData?.sub_speciality_information?.id,
                    speciality_name: singleBulkData?.sub_speciality_information?.name,
                  });

                  setValue('date', getToday());

                  setValue(
                    'name',
                    `${singleBulkData?.patient_information?.first_name || ''} ${singleBulkData?.patient_information?.middle_name || ''} ${
                      singleBulkData?.patient_information?.family_name || ''
                    }`
                  );
                  // setValue('duration', singleBulkData?.service_information?.service_duration);
                  setValue('patient_mrn', singleBulkData?.patient_information?.patient_mrn);
                  setValue('patient_type', isInvoiceType(singleBulkData?.bill_type));

                  setValue('visit_type', 'Standard'); // static
                  setValue('service_type', singleBulkData?.appointment_information?.service_type);
                  setValue('session_per_day', singleBulkData?.no_of_session);

                  //   singleBulkData?.session_day?.map((item) => {
                  //     dispatch(
                  //       handleWeekDays({
                  //         selected: item,
                  //         newValue: true,
                  //       })
                  //     );
                  //   });
                }
              });
          });
      });
  };

  const handleStartTimePicker = (newValue) => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    let startTime = moment(newValue, 'h:mm A');
    setValue('start_time', startTime.format('hh:mm A'));
    let durationMinutes = watch('duration');
    let endTime = startTime.clone().add(durationMinutes, 'minutes');
    let endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  // const handleDuration = (newValue) => {
  //   var startTime = moment(watch('start_time'), 'h:mm A');
  //   var endTime = startTime.clone().add(newValue, 'minutes');
  //   var endTimeStr = endTime.format('hh:mm A');
  //   setValue('end_time', endTimeStr);
  // };

  const handleEditBulk = () => {
    setIsOpen(true);

    dispatch(ViewBulkAppointment(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        let singleBulkAptData = data?.data;

        if (data?.success) {
          dispatch(GetBulkBusinessUnit(userData?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              setValue('business_unit', singleBulkAptData?.business_unit_information);
            });

          // handleDurationList(singleBulkAptData?.service_duration);
          dispatch(CalendarStaff())
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                const index = data?.data?.findIndex((i) => i?.id === singleBulkAptData?.staff_information?.id);
                const doctorsArr = data?.data;
                setValue('staff_id', data?.data[index]);
                dispatch(
                  CalendarSpStaff({
                    date: singleBulkAptData?.appointment_date
                      ? moment(singleBulkAptData?.appointment_date).format('DD-MM-YYYY')
                      : '',
                    practitioner_id: data?.data[index]?.id,
                    allow_multiple_appointments: data?.data[index]?.allow_multiple_appointments,
                  })
                )
                  .unwrap()
                  .then(({ data, success }) => {
                    if (data?.success) {
                      const SpIndex = data?.data?.findIndex((i) => i?.id === singleBulkAptData?.speciality_id);

                      setValue('speciality_id', data?.data[SpIndex] || '');
                      setValue('date', singleBulkAptData.appointment_date);
                      setValue(
                        'name',
                        `${singleBulkAptData?.patient_information?.first_name || ''} ${singleBulkAptData?.patient_information?.middle_name || ''} ${
                          singleBulkAptData?.patient_information?.family_name || ''
                        }`
                      );
                      setValue('start_time', moment(singleBulkAptData?.start_time, 'HH:mm:ss').format('hh:mm A'));
                      setValue('end_time', moment(singleBulkAptData?.end_time, 'HH:mm:ss').format('hh:mm A'));
                      setValue('expiry_date', singleBulkAptData?.expiry_date);
                      setValue('duration', singleBulkAptData?.duration);
                      setValue('patient_mrn', singleBulkAptData?.patient_information?.patient_mrn);
                      setValue('patient_type', singleBulkAptData?.patient_type);
                      setValue('visit_type', 'Standard'); // static
                      setValue('service_type', singleBulkAptData?.service_type);
                      setValue('reminder_profile', singleBulkAptData?.reminder_profile);
                      setValue('session_interval', singleBulkAptData?.session_interval);
                      singleBulkAptData &&
                        singleBulkAptData?.session_day.split(',')?.map((item) => {
                          dispatch(
                            handleWeekDays({
                              selected: item,
                              newValue: true,
                            })
                          );
                        });
                      setValue('session_per_day', singleBulkAptData?.no_of_session);
                      if (data.success) {
                        dispatch(handleTableChange({ check: 'removeAll' }));

                        // dispatch(
                        //   handleTableChange({
                        //     check: 'newList',
                        //     newValue: {
                        //       startTime: item?.start_time,
                        //       endTime: item?.end_time,
                        //       duration: item?.duration,
                        //       doctor: doctorsArr.find((d) => d.name === item?.practitioner_name),
                        //       speciality: watch('speciality_id'),
                        //       data: singleBulkAptData.bulkApppoinent,
                        //       specialityList: calendarSpList.filter((v, i) => {
                        //         return i !== 0;
                        //       }),
                        //     },
                        //   })
                        // );

                        // singleBulkAptData?.bulkApppoinent?.length > 0 &&
                        //   singleBulkAptData?.bulkApppoinent.map((item) => {
                        //     console.log('doctorsArr', doctorsArr);
                        //     return dispatch(
                        //       handleTableChange({
                        //         check: 'newList',
                        //         newValue: {
                        //           startTime: item?.start_time,
                        //           endTime: item?.end_time,
                        //           duration: item?.duration,
                        //           doctor: doctorsArr.find((d) => d.name === item?.practitioner_name),
                        //           speciality: {
                        //             ...item?.speciality_information,
                        //             sub_specialities: item?.sub_specialty_information,
                        //           },
                        //           date: item?.date,
                        //           info: data,
                        //           checkAvlData: item,
                        //         },
                        //       })
                        //     );
                        //   });

                        dispatch(
                          handleTableChange({
                            check: 'addChkSession',
                          })
                        );
                      }
                    }
                  });
              }
            });

          // dispatch(GetBulkSpecialitySubSp(singleBulkAptData?.business_unit_id)).then(() => {
          //   dispatch(
          //     handleSpSubspDocList({
          //       spId: singleBulkAptData?.speciality_info?.id,
          //       subSpId: singleBulkAptData?.sub_speciality_information?.id,
          //     })
          //   );

          //   // func. to get doctor & time list

          //   dispatch(
          //     GetBulkDoctors({
          //       business_unit_id: singleBulkAptData?.business_unit_id,
          //       sub_speciality_id: singleBulkAptData?.speciality_information?.id,
          //       appointment_date: getDateFormate(getToday()),
          //     })
          //   )
          //     .unwrap()
          //     .then(({ data }) => {
          //       if (data?.success) {
          //         const index = data?.data?.findIndex((i) => i?.id === singleBulkAptData?.staff_id);
          //         dispatch(
          //           handleBulkTimeList({
          //             doctor: data?.data[index],
          //           })
          //         );
          //         setValue('staff_id', data?.data[index]);
          //         dispatch(CalendarStaff())
          //           .unwrap()
          //           .then(({ data }) => {
          //             if (data.success) {
          //               dispatch(
          //                 CalendarSpStaff({
          //                   date: singleBulkAptData?.appointment_date,
          //                   practitioner_id: data?.data[index]?.id,
          //                   allow_multiple_appointments: data?.data[index]?.allow_multiple_appointments,
          //                 })
          //               )
          //                 .unwrap()
          //                 .then(({ data, success }) => {
          //                   if (data?.success) {
          //                     setValue('speciality_id', data?.data[1] || '');
          //                     for (const item of singleBulkAptData?.bulkApppoinent) {
          //                       console.log('item', item);
          //                       dispatch(
          //                         handleTableChange({
          //                           check: 'newList',
          //                           newValue: {
          //                             startTime: moment(item?.start_time, 'HH:mm:ss').format('hh:mm A'),
          //                             endTime: moment(item?.end_time, 'HH:mm:ss').format('hh:mm A'),
          //                             duration: item?.duration,
          //                             doctor: watch('staff_id'),
          //                             speciality: {
          //                               id: item?.bu_speciality_information?.id,
          //                               speciality_name: item?.bu_speciality_information?.name,
          //                               ...item?.bu_speciality_information,
          //                               sub_speciality: [item?.sub_speciality_information],
          //                             },
          //                             date: item?.date,
          //                             info: data,
          //                           },
          //                         })
          //                       );
          //                     }
          //                   }
          //                 });
          //             }
          //           });

          //         // dispatch(
          //         //   handleTableChange({
          //         //     check: 'newList',
          //         //     newValue: singleBulkAptData?.bulkApppoinent,
          //         //     duration: watch('duration'),
          //         //   })
          //         // );
          //       }
          //     });

          //   setValue('business_unit', singleBulkAptData?.business_unit_information?.name);
          //   setValue('speciality_id', {
          //     id: singleBulkAptData?.bu_speciality_information?.id,
          //     speciality_name: singleBulkAptData?.bu_speciality_information?.name,
          //   });
          //   setValue('sub_specialty_id', {
          //     id: singleBulkAptData?.sub_speciality_information?.id,
          //     speciality_name: singleBulkAptData?.sub_speciality_information?.name,
          //   });
          //   setValue('start_time', moment(singleBulkAptData?.start_time, 'HH:mm:ss').format('hh:mm A'));
          //   setValue('end_time', moment(singleBulkAptData?.end_time, 'HH:mm:ss').format('hh:mm A'));
          //   setValue('duration', singleBulkAptData?.duration);
          //   setValue('date', new Date(singleBulkAptData?.appointment_date));
          //   setValue('visit_type', singleBulkAptData?.visit_type);
          //   setValue('service_type', singleBulkAptData?.service_type);
          //   setValue('session_per_day', singleBulkAptData?.session_per_day || 1);
          //   setValue('reminder_profile', singleBulkAptData?.reminder_profile);
          //   setValue('session_interval', singleBulkAptData?.session_interval);
          //   setValue('patient_type', singleBulkAptData?.patient_type);
          //   // setValue('bill_type', singleBulkAptData?.invoice_type);
          //   setValue('patient_mrn', singleBulkAptData?.patient_information?.patient_mrn);
          //   setValue('expiry_date', singleBulkAptData?.expiry_date);
          //   setValue(
          //     'name',
          //     `${singleBulkAptData?.patient_information?.first_name || ''} ${singleBulkAptData?.patient_information?.middle_name || ''} ${
          //       singleBulkAptData?.patient_information?.family_name || ''
          //     }`
          //   );
          //   handleDuration(singleBulkAptData?.duration);
          //   singleBulkAptData?.session_day.split(',')?.map((item) => {
          //     dispatch(
          //       handleWeekDays({
          //         selected: item,
          //         newValue: true,
          //       })
          //     );
          //   });
          // });
        }
      });
  };

  useEffect(() => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );
    reset();

    handleEditBulk();
  }, []);

  return (
    <>
      {isOpen && (
        <MuiDialog open={isOpen} close={() => handleClose()} title={t('Update Bulk appointment')} size="lg">
          <Grid container spacing={2} marginTop={0} component="form" noValidate>
            <Grid item xs={12} sx={6} md={3}>
              <MuiAutoComplete
                name="business_unit"
                label={t('Business Unit')}
                disableClearable={true}
                list={bulkBUList || []}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.name || bulkBUList[0]?.name || ''}
                changehandler={(newValue) => handleBulkBU(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiAutoComplete
                name="staff_id"
                label={t('Practitioner')}
                getOptionLabel={(option) => option.name || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                disableClearable={true}
                changehandler={(newValue) => {
                  dispatch(
                    handleTableChange({
                      check: 'removeAll',
                    })
                  );
                  dispatch(
                    CalendarSpStaff({
                      date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
                      practitioner_id: newValue?.id,
                      allow_multiple_appointments: newValue?.allow_multiple_appointments,
                    })
                  )
                    .unwrap()
                    .then(({ data, success }) => {
                      if (success) setValue('speciality_id', data.data[1] || '');
                    });
                }}
                list={calendarStaffList || []}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiAutoComplete
                name="speciality_id"
                label={t('Speciality')}
                disabled={!watch('staff_id')}
                disableClearable={true}
                list={
                  calendarSpList.filter((v, i) => {
                    return i !== 0;
                  }) || []
                }
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.speciality_name || ''}
                changehandler={(newValue) => {
                  dispatch(
                    handleTableChange({
                      check: 'removeAll',
                    })
                  );
                }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="appointment_status"
                label={t('Appointment Status')}
                disabled={true}
                inputValue="Scheduled"
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="name"
                label={t('Patient Name')}
                disabled={true}
                required={false}
                inputValue={`${selectedItem?.patient_information?.first_name || ''} ${selectedItem?.patient_information?.middle_name || ''} ${selectedItem?.patient_information?.family_name || ''}`}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="patient_mrn"
                label={t('Patient Mrn')}
                disabled={true}
                required={false}
                control={control}
                inputValue={selectedItem?.patient_information?.patient_mrn || ''}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="patient_type"
                label={t('Patient Type')}
                disabled={true}
                inputValue={selectedItem?.bill_type || ''}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <CustomDatePicker
                label={t('Date')}
                selected={watch('date')}
                onChange={(value) => {
                  handleBulkDate(value);
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <CustomTimePicker label={t('From')} timeValue={watch('start_time')} getValue={handleStartTimePicker} />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiAutoComplete
                name="duration"
                label={t('duration')}
                isRequired={true}
                disableClearable={true}
                list={calSlotObj?.duration?.split(',') || []}
                isOptionEqualToValue={(option, value) => option === value}
                getOptionLabel={(option) => option || ''}
                changehandler={(newValue) => handleDuration(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <CustomTimePicker label={t('To')} disabled={true} timeValue={watch('end_time')} />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="visit_type"
                label={t('Visit Type')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiAutoComplete
                name="service_type"
                label={t('Service Type')}
                isRequired={true}
                disableClearable={true}
                list={serviceTypeList || []}
                isOptionEqualToValue={(option, value) => option === value}
                getOptionLabel={(option) => option || ''}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>

            <Grid item xs={12} sx={6} md={3}>
              <MuiSelect
                name="session_per_day"
                label={t('# Sessions Per Day')}
                changeHandler={(newValue) => {
                  dispatch(
                    handleBulkTimeList({
                      doctor: watch('staff_id'),
                      duration: Number(watch('duration')) * Number(newValue),
                    })
                  );
                }}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {numberOfSessionsList.map((item) => (
                  <MenuItem value={item}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                name="reminder_profile"
                label={t('Reminder Profile')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiSelect
                name="session_interval"
                label={t('Interval')}
                changeHandler={(newValue) => handleSessionInterval(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {intervalList.map((item) => (
                  <MenuItem value={item}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <CustomDatePicker
                label={t('Expiry Date')}
                selected={watch('expiry_date')}
                minDate={maxExpiryDate}
                onChange={(value) => {
                  setValue('expiry_date', value);
                }}
              />
            </Grid>
            <Grid item xs={12} sx={6} md={3}>
              <MuiTextField
                label={t('Primary Doctor')}
                disabled={true}
                inputValue={singleCompletedBulk?.practitioner_information?.name}
                required={false}
              />
            </Grid>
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
              {weekDaysList?.map((item, index) => (
                <MuiCheckBox
                  key={index}
                  // name="create_advance_receipt"
                  label={item?.day}
                  value={item?.status}
                  changehandler={(newValue) =>
                    dispatch(
                      handleWeekDays({
                        selected: item?.day,
                        newValue,
                      })
                    )
                  }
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
              <BulkAvailabilityTable docList={calendarStaffList} data={availabilityList} watch={watch} />
            </Grid>
            <Grid item xs={12} align="right">
              <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => handleClose()} />
              <MuiSubmitBtn type="button" variant="contained" text={t('save')} onClick={() => handleSaveBulk()} />
            </Grid>
          </Grid>
        </MuiDialog>
      )}
      {isConfirm === 1 && <BulkDoubleCheck open={isConfirm === 1 ? true : false} close={() => setIsConfirm(2)} />}
    </>
  );
};
const serviceTypeList = [
  'Consultation',
  'Free Consultation',
  'Treatment',
  'Free Treatment',
  'Functional',
  'Home care',
  'Yoga',
  'Pilates',
  'Splint',
];

export default UpdateBulkApptModal;

const intervalList = ['Day', 'Week'];
//, 'Month'
{
  /* <Grid item xs={12} sx={6} md={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              disableClearable={true}
              list={bulkSpecialityList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || bulkSpecialityList[0]?.speciality_name || ''}
              changehandler={(newValue) => handleBulkSp(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={3}>
            <MuiAutoComplete
              name="sub_specialty_id"
              label={t('Sub Speciality')}
              disableClearable={true}
              list={bulkSubSpecialityList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || bulkSubSpecialityList[0]?.name || ''}
              changehandler={(newValue) => handleBulkSubSp(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('Practitioner')}
              disableClearable={true}
              list={bulkDoctorList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || bulkDoctorList[0]?.name || ''}
              changehandler={(newValue) => handleBulkDoc(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */
}
{
  /* <Grid item xs={12} sx={6} md={3}>
            <MuiAutoComplete
              name="start_time"
              label={t('Start Time')}
              disableClearable={true}
              list={bulkSlotTimeList || []}
              isOptionEqualToValue={(option, value) => option.start_time === value.start_time}
              getOptionDisabled={(option) => option?.status}
              getOptionLabel={(option) => option?.start_time || ''}
              changehandler={(newValue) => handleStartTime(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={3}>
            <MuiSelect
              name="duration"
              label={t('Duration')}
              changeHandler={(newValue) => handleDuration(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            >
              {durationList.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>

          <Grid item xs={12} sx={6} md={3}>
            <MuiTextField
              name="end_time"
              label={t('End Time')}
              disabled={true}
              inputValue={watch('end_time')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */
}
