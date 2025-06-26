import { Box, Button, Snackbar, Tab, Tabs } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptDetails, { matchDur } from './appt-details/ApptDetails';
import ApptBilling from './appt-billing';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import {
  handleApptData,
  handleApptServiceType,
  handleApptStaff,
  handleAptFrom,
  handleStaffRosterBreak,
  setApptModal,
} from './config/AddUpdateApptSlice';
import { fTimeString, fTime24 } from 'src/utils/formatTime';
import {
  CreateApptFromWaiting,
  GetApptServiceType,
  GetApptStaff,
  GetApptStaffSp,
  GetApptStatus,
  GetApptType,
  SearchApptPatient,
  ViewSingleAppt,
} from './config/AddUpdateApptApi';
import { handleAptBlockList } from '../appt-calendar/config/ApptCalendarSlice';
import PatientInsuranceInfo from 'src/features/patients/components/PatientInsuranceInfo';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import PatientCreditInfo from 'src/features/patients/components/PatientCreditInfo';
import ApptLogs from './components/ApptLogs';
import { t } from 'i18next';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import ApptMyPackages from './appt-my-packages';
import ApptForms from './appt-forms';
import VideocamIcon from '@mui/icons-material/Videocam';
import MicIcon from '@mui/icons-material/Mic';
import { handleNotify } from 'src/services/shared/SharedSlice';
import { GetCashCustomers } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import { toast } from 'react-toastify';

const AddUpdateAppt = () => {
  const dispatch = useDispatch();
  const newApptFetch = useRef(false);
  const { selectedPatientInsurance, selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { apptModalDetails, singleApptData, apptModal, calSlotObj, aptViewFrom, apptStatusList, apptServiceTypeList } =
    useSelector((state) => state.AddUpdateApptSlice);
  const { apptFilterObj, calendarStaffList, SpListForPopUp, viewType, apptBlockTimeList, staffRosterObj } = useSelector(
    (state) => state.ApptCalendarSlice
  );

  const { isNotify } = useSelector((state) => state.SharedSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const {
    appointment,
    appointment_invoice,
    appointment_receipt,
    appointment_billing,
    appointment_activity_log,
    appointment_information,
    patient_creditor_information,
    patient_insurance_information,
  } = roleHasPermissionList;
  const { handleSubmit, control, reset, setValue, watch, getValues, formState, setError, clearErrors } = useForm({
    defaultValues: {
      appt_id: '',
      date: moment(new Date()),
      till_date: moment(new Date()),
      speciality_id: '',
      sub_speciality_id: '',
      patient_id: '',
      patient_name: '',
      patient_mrn: '',
      patient_type: '',
      visit_type: 'Standard',
      appointment_type: '',
      appointment_status: '',
      staff_id: '',
      start_time: '',
      duration: '15',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
      allow_sms: false,
      send_email: false,
      charge_consultation: false,
      patient_confirmed: false,
      repeat_appt: false,
      name: '',
      phone: '',
      iqama_id_no: '',
      telehealth_status: 'In Person',
    },
  });
  const buObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const durationList = calSlotObj?.duration
    ? calSlotObj?.duration?.split(',')
    : buObj?.duration_slot?.duration?.split(',');

  const [select, setSelect] = useState(0);
  const [meetingModal, setMeetingModal] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [openSnack, setOpenSnack] = useState(false);

  const updateApptApi = (apptId) => {
    dispatch(ViewSingleAppt(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const spData = {
            id: newObj?.speciality_information?.id,
            speciality_name: newObj?.speciality_information?.speciality_name,
            sub_specialities: [newObj?.sub_specialty_id],
          };
          var pInfo = newObj?.patient_information?.patient_mrn
            ? newObj?.patient_information
            : {
                ...newObj?.patient_information,
                patient_mrn: newObj?.patient_information?.patient_temp_mrn,
              };
          setValue('patient_id', pInfo);
          setValue('patient_type', newObj?.patient_type);
          setValue('staff_id', newObj?.staff_id);
          setValue('speciality_id', spData);
          setValue('date', newObj?.appointment_date);
          setValue('till_date', newObj?.recuring_appointment?.end_date);
          setValue('visit_type', newObj?.visit_type || watch('visit_type'));
          setValue('telehealth_status', newObj?.telehealth_status);
          setValue('start_time', fTimeString(newObj?.start_time));
          setValue('send_email', newObj?.patient_information?.send_email || false);
          setValue('duration', newObj?.duration);
          setValue('end_time', fTimeString(newObj?.end_time));
          setValue('patient_confirmed', newObj?.appointment_information?.patient_confirmed);

          var sType = newObj?.user_service_type?.find(
            (i) => i?.service_type_id === newObj?.service_type_information?.id
          );
          dispatch(
            handleApptServiceType({
              check: 'list',
              newList: newObj?.user_service_type,
            })
          );
          setValue('service_type', sType);
          // setValue('comment', newObj?.comment);
          // if (newObj?.patient_information?.comment) {
          //   setOpenSnack(true);
          // } else {
          //   setOpenSnack(false);
          // }

          dispatch(GetApptType())
            ?.unwrap()
            .then(({ data }) => {
              var selected = data?.data?.find((i) => i?.id == newObj?.appointment_type);
              setValue('appointment_type', selected || null);
            });
          dispatch(GetApptStatus('Update Appointment'))
            ?.unwrap()
            .then(({ data }) => {
              var selected = data?.data?.find((i) => i?.id == newObj?.appointment_status);
              if (selected) {
                setValue('appointment_status', selected || null);
              } else {
                setValue('appointment_status', newObj?.appt_status_information || null);
              }
            });
          // dispatch(GetApptServiceType())
          //   ?.unwrap()
          //   .then(({ data }) => {
          //     var selected = data?.data?.find((i) => i?.id == newObj?.service_type);
          //     setValue('service_type', selected || null);
          //   });

          if (newObj?.patient_type === 'Insurance') {
            dispatch(SinglePatientInsurance(newObj?.patient_information?.id));
          }
          if (newObj?.patient_type === 'Credit') {
            dispatch(PatientCredit(newObj?.patient_information?.id));
          }

          if (newObj?.recuring_appointment?.appointments?.length > 0) {
            setValue('repeat_appt', true);
          }
          dispatch(
            handleStaffRosterBreak({
              type: 'breakArr',
              obj: newObj?.roster_info,
            })
          );
          const billBody = {
            appointment_id: newObj?.id,
            business_unit_id: logedinBusinessunitList[0]?.id,
            bill_type: newObj?.patient_type,
            practitioner_id: newObj?.staff_id?.id,
            patient_id: newObj?.patient_information?.id,
            gender: newObj?.patient_information?.gender,
          };

          // dispatch(GetBillingAppt(billBody))
          //   .unwrap()
          //   .then(({ data }) => {
          //     dispatch(
          //       handleApptBulkServices({
          //         check: 'list',
          //         newList: data?.data?.bulk_service,
          //       })
          //     );
          //     dispatch(
          //       handleBillPackageService({
          //         check: 'list',
          //         newList: data?.data?.draft_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
          //       })
          //     );
          //   });

          // console.log(apptFilterObj?.staff_id?.id, newObj?.staff_id?.id);
          if (apptFilterObj?.staff_id?.id == newObj?.staff_id?.id) {
            dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
            dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
          }
          if (aptViewFrom === 'apptList') {
            if (newObj?.staff_id?.allow_multiple_appointments == 0) {
              dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
            }
            dispatch(GetApptStaff())
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  dispatch(
                    GetApptStaffSp({
                      date: moment(newObj?.appointment_date).format('DD-MM-YYYY'),
                      practitioner_id: newObj?.staff_id?.id,
                      doc_name: newObj?.staff_id?.name || '',
                      allow_multiple_appointments: newObj?.staff_id?.allow_multiple_appointments,
                    })
                  );
                }
              });
          }
        }
      });
  };

  const addAppApi = () => {
    setValue('patient_id', apptModalDetails?.patient_id);
    setValue('patient_type', apptModalDetails?.patient_type);
    setValue('date', apptModalDetails?.date);
    setValue('visit_type', apptModalDetails?.visit_type || watch('visit_type'));
    setValue('start_time', apptModalDetails?.start_time);
    setValue('telehealth_status', apptModalDetails?.telehealth_status);

    dispatch(GetApptType())
      ?.unwrap()
      .then(({ data }) => {
        setValue('appointment_type', data?.data[0] || null);
      });
    dispatch(GetApptStatus('Create Appointment'))
      ?.unwrap()
      .then(({ data }) => {
        setValue('appointment_status', data?.data[0] || null);
      });

    dispatch(GetCashCustomers());
    // dispatch(GetApptServiceType())
    //   ?.unwrap()
    //   .then(({ data }) => {
    //     setValue('service_type', data?.data[0] || null);
    //   });

    if (aptViewFrom === 'apptList') {
      dispatch(GetApptStaff())
        .unwrap()
        .then(({ data }) => {
          if (data.success && data?.data?.length > 0) {
            // setValue('staff_id', data?.data[0]);
            dispatch(
              GetApptStaffSp({
                date: moment(apptModalDetails?.date).format('DD-MM-YYYY'),
                practitioner_id: data?.data[0]?.id,
                doc_name: data?.data[0]?.name || '',
                allow_multiple_appointments: data?.data[0]?.allow_multiple_appointments,
              })
            )
              .unwrap()
              .then((response) => {
                const data = response?.result?.data || null;
                if (data?.success) {
                  // setValue('speciality_id', data?.data[0]);
                  // console.log(data);
                  // dispatch(
                  //   handleStaffRosterBreak({
                  //     type: 'breakArr',
                  //     obj: data?.roster_info,
                  //   })
                  // );
                }
              });
          }
        });

      // setValue('patient_id', singlePatientView?.patient_information);
    } else {
      setValue('staff_id', apptModalDetails?.staff_id);
      // if (viewType === 'week') {
      dispatch(
        GetApptStaffSp({
          date: moment(apptModalDetails?.date).format('DD-MM-YYYY'),
          practitioner_id: apptModalDetails.staff_id?.id,
          doc_name: apptModalDetails.staff_id?.name || '',
          allow_multiple_appointments: apptModalDetails.staff_id?.allow_multiple_appointments,
        })
      )
        .unwrap()
        .then((response) => {
          const data = response?.result?.data || null;
          if (data?.success) {
            var sType = data?.user_service_type?.length > 0 ? data?.user_service_type[0] : null;
            dispatch(
              handleApptServiceType({
                check: 'list',
                newList: data?.user_service_type,
              })
            );
            setValue('service_type', sType);
            var iArr = [...sType?.services, ...sType?.packages];
            if (iArr?.length > 0) {
              const dSum = matchDur(iArr);
              const findOne = durationList?.find((i) => i == dSum);
              if (findOne) {
                setValue('duration', findOne);

                var startTime = moment(apptModalDetails?.start_time, 'h:mm A');
                var endTime = startTime.clone().add(findOne, 'minutes');
                // Check if endTime is exactly 12:00 AM
                if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
                  endTime = endTime.clone().set({ hour: 23, minute: 59 }); // Set to 11:59 PM
                }
                var endTimeStr = endTime.format('hh:mm A');
                setValue('end_time', endTimeStr);
              } else {
                setValue('duration', '');
                toast.warn('Your service type duration is not present in Calendar duration');
              }
            } else {
              setValue('duration', apptModalDetails?.duration);
              setValue('end_time', apptModalDetails?.end_time);
            }

            setValue('speciality_id', data?.data[0]);

            // dispatch(
            //   handleStaffRosterBreak({
            //     type: 'breakArr',
            //     obj: data?.roster_info,
            //   })
            // );
          }
        });
      // } else {
      // dispatch(
      //   handleStaffRosterBreak({
      //     type: 'list',
      //     breakList: apptBlockTimeList,
      //     obj: staffRosterObj,
      //   })
      // );
      // }
    }
  };

  const waitingApptApi = () => {
    dispatch(CreateApptFromWaiting(calSlotObj?.waiting_appt_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          console.log({ newObj });
          setValue('patient_id', newObj?.patient_information);
          setValue('patient_type', newObj?.patient_information?.bill_type || '');
          setValue('staff_id', newObj?.staff_id);
          setValue('date', newObj?.appointment_date);
          setValue('till_date', newObj?.recuring_appointment?.end_date);
          setValue('visit_type', newObj?.visit_type || watch('visit_type'));
          setValue('speciality_id', newObj?.speciality_information);
          setValue('telehealth_status', newObj?.telehealth_status);
          setValue('start_time', fTimeString(newObj?.start_time));
          setValue('send_email', newObj?.patient_information?.send_email || false);
          setValue('duration', newObj?.duration || '15');
          setValue('end_time', fTimeString(newObj?.end_time));
          setValue('patient_confirmed', newObj?.appointment_information?.patient_confirmed);
          setValue('comment', newObj?.comment);
          if (newObj?.patient_information?.comment) {
            setOpenSnack(true);
          } else {
            setOpenSnack(false);
          }

          dispatch(GetApptType())
            ?.unwrap()
            .then(({ data }) => {
              if (data?.success) {
                console.log({ data: data?.data });
                var selected = data?.data[0];
                setValue('appointment_type', selected || null);
              }
            });
          dispatch(GetApptStatus('Update Appointment'))
            ?.unwrap()
            .then(({ data }) => {
              var selected = data?.data[0];
              setValue('appointment_status', selected || null);
            });
          dispatch(GetApptServiceType())
            ?.unwrap()
            .then(({ data }) => {
              var selected = data?.data[0];
              setValue('service_type', selected || null);
            });

          if (newObj?.patient_type === 'Insurance') {
            dispatch(SinglePatientInsurance(newObj?.patient_information?.id));
          }
          if (newObj?.patient_type === 'Credit') {
            dispatch(PatientCredit(newObj?.patient_information?.id));
          }

          if (newObj?.recuring_appointment?.appointments?.length > 0) {
            setValue('repeat_appt', true);
          }

          dispatch(GetApptStaff())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  GetApptStaffSp({
                    date: moment(newObj?.appointment_date).format('DD-MM-YYYY'),
                    practitioner_id: newObj?.staff_id?.id,
                    doc_name: newObj?.staff_id?.name || '',
                    allow_multiple_appointments: newObj?.staff_id?.allow_multiple_appointments,
                  })
                )
                  .unwrap()
                  .then(({ result }) => {
                    if (result?.data?.success) {
                      var selected = result?.data?.data?.find((i) => i?.id == newObj?.speciality_id);
                      // console.log({ selected });
                      const spData = {
                        id: newObj?.speciality_information?.id,
                        speciality_name: newObj?.speciality_information?.name,
                        sub_specialities: [newObj?.sub_speciality_information],
                      };
                      console.log({ spData: result?.data?.data });
                      setValue('speciality_id', spData || null);
                      console.log(data);
                      // dispatch(
                      //   handleStaffRosterBreak({
                      //     type: 'breakArr',
                      //     obj: data?.roster_info,
                      //   })
                      // );
                    }
                  });
              }
            });
        }
      });
  };

  useEffect(() => {
    if (isNotify) {
      if (calSlotObj?.id) updateApptApi(calSlotObj?.id);
      if (isNotify) dispatch(handleNotify(false));
    }
    if (newApptFetch.current) return;
    newApptFetch.current = true;
    dispatch(
      handleApptStaff({
        check: 'list',
        dList: calendarStaffList,
        sList: SpListForPopUp,
      })
    );
    if (calSlotObj?.id) {
      updateApptApi(calSlotObj?.id);
    } else if (calSlotObj?.waiting_appt_id) {
      waitingApptApi();
    } else {
      addAppApi();
    }
  }, [isNotify]);

  useEffect(() => {
    const checkTime = () => {
      if (singleApptData?.start && singleApptData?.start_time) {
        // Get date from singleApptData.start and time from singleApptData.start_time
        const appointmentDate = new Date(singleApptData?.start);
        const [hours, minutes, seconds] = singleApptData?.start_time?.split(':').map(Number);

        // Set the time part of the appointment date
        appointmentDate.setHours(hours, minutes, seconds || 0);

        const currentTime = new Date();
        const timeDifference = appointmentDate - currentTime;

        // 5 minutes in milliseconds
        const fiveMinutes = 5 * 60 * 1000;

        // If within 5 minutes, enable blinking
        setIsBlinking(timeDifference <= fiveMinutes && timeDifference > 0);
      }
    };

    // Check every second
    const interval = setInterval(checkTime, 1000);

    return () => clearInterval(interval);
  }, [singleApptData?.start, singleApptData?.start_time]);

  const handleAptTab = () => {};

  const handleBillTab = () => {
    dispatch(
      handleApptData({
        check: 'fillData',
        newData: getValues(),
      })
    );
  };

  const handleClose = async () => {
    if (apptFilterObj?.staff_id?.allow_multiple_appointments == 0 && singleApptData?.id) {
      dispatch(handleAptBlockList({ type: 'add', newAptObj: singleApptData }));
      dispatch(handleStaffRosterBreak({ type: 'add', newAptObj: singleApptData }));
    }
    dispatch(handleAptFrom(''));
    reset();
    dispatch(setApptModal(false));
    setTimeout(() => {
      dispatch(handleApptData({ check: 'reset' }));
    }, 100);
  };

  useEffect(() => {
    if (!apptModal) {
      console.log({ apptModal });
      dispatch(handleApptData({ check: 'reset' }));
    }
  }, [apptModal]);

  const handleInsCreditTab = () => {
    if (watch('patient_type') === 'Insurance') {
      dispatch(SinglePatientInsurance(watch('patient_id')?.id));
    }
  };

  const handleChange = (value, newValue) => {
    const tabText = value?.target?.innerText;
    if (tabText === 'Details') {
      handleAptTab();
    } else if (tabText === 'Billing') {
      handleBillTab();
    } else if (tabText === 'My Packages') {
    } else if (tabText === 'Insurance' || tabText === 'Credit') {
      handleInsCreditTab();
    } else if (tabText === 'Forms') {
    } else if (tabText === 'Activity Logs') {
    }
    setSelect(newValue);
  };

  const is_billing = () => {
    if (singleApptData?.id) {
      return (
        watch('patient_id')?.id && singleApptData?.patient_information?.patient_mrn > 0 && appointment_billing?.view
      );
    }
  };

  const statusObj = apptStatusList?.find((i) => i?.id == singleApptData?.appointment_status);
  let isapptEdit = !appointment_information?.edit || statusObj?.no_edit;
  let isInsPatient = singleApptData?.id && watch('patient_type') === 'Insurance' && patient_insurance_information?.view;
  let isCreditPatient = singleApptData?.id && watch('patient_type') === 'Credit' && patient_creditor_information?.view;
  let isActivityLog = singleApptData?.id && appointment_activity_log?.view;

  const apptRelatedObj = {
    apptID: singleApptData?.id,
    pType: singleApptData?.patient_type,
    staffId: singleApptData?.staff_id?.id,
    spID: singleApptData?.speciality_information?.id,
    subSpId: singleApptData?.sub_specialty_id?.id,
    pObj: {
      id: singleApptData?.patient_information?.id,
      gender: singleApptData?.patient_information?.gender,
      country_id: singleApptData?.patient_information?.country_id,
      id_type: singleApptData?.patient_information?.id_type,
    },
    apptDate: singleApptData?.appointment_date,
    apptTime: singleApptData?.start_time,
    isSimpleSer: singleApptData?.staff_id?.allow_service,
    isSimplePkg: singleApptData?.staff_id?.allow_package,
    isAssignSer:
      singleApptData?.patient_type === 'Cash' &&
      (apptModalDetails?.staff_id?.allow_assign_service ||
        false ||
        apptModalDetails?.staff_id?.allow_assign_package ||
        false),
    isAssignPkg:
      singleApptData?.patient_type === 'Cash' &&
      (apptModalDetails?.staff_id?.allow_assign_service ||
        false ||
        apptModalDetails?.staff_id?.allow_assign_package ||
        false),
    referralInfo:
      apptModalDetails.patient_type === 'Cash' ? apptModalDetails?.patient_id?.referred_by_information : null,
    pInsInfo: selectedPatientInsurance,
    pCreditInfo: selectedPatientCredit,
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: (
        <ApptDetails
          handleSubmit={handleSubmit}
          control={control}
          reset={reset}
          setValue={setValue}
          watch={watch}
          getValues={getValues}
          setError={setError}
          clearErrors={clearErrors}
          viewOnly={isapptEdit}
          updateApptApi={updateApptApi}
        />
      ),
      isShow: true,
    },
    {
      label: t('billing'),
      TabPanel: <ApptBilling apptRelatedObj={apptRelatedObj} viewOnly={isapptEdit} />,
      isShow: is_billing(),
    },
    {
      label: t('My Packages'),
      TabPanel: <ApptMyPackages apptRelatedObj={apptRelatedObj} viewOnly={isapptEdit} />,
      isShow: is_billing(),
    },
    {
      label: t(watch('patient_type')),
      TabPanel:
        watch('patient_type') === 'Insurance' ? (
          <PatientInsuranceInfo pId={watch('patient_id')?.id} />
        ) : (
          <PatientCreditInfo pId={watch('patient_id')?.id} />
        ),
      isShow: watch('patient_type') === 'Insurance' ? isInsPatient : isCreditPatient,
    },
    {
      label: 'Forms',
      TabPanel: <ApptForms />,
      isShow: singleApptData?.id,
    },
    {
      label: t('Logs'),
      TabPanel: <ApptLogs />,
      isShow: isActivityLog,
    },
  ];

  const apptTitle = singleApptData?.id
    ? `${t('update_appointment')} - ${singleApptData?.appointment_id ? singleApptData?.appointment_id : ''}`
    : `${t('add_appointment')}`;

  const handleSnackClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpenSnack(false);
  };

  console.log(singleApptData,"singleApptData");
  

  return (
    <>
      <MuiSideModal
        title={
          <Box>
            <span>{apptTitle}</span>

            {singleApptData?.telehealth_status === 'Video' || singleApptData?.telehealth_status === 'Audio' ? (
              <Button
                variant="outlined"
                type="submit"
                sx={{
                  width: isBlinking ? '10rem' : '9rem',
                  height: '2rem',
                  marginLeft: '15px',
                  position: 'relative',
                  borderColor: isBlinking ? '#4fb6bb' : 'primary.main',
                  animation: isBlinking ? 'blinking-border 1s infinite' : 'none',
                  borderWidth: isBlinking ? '2px !important' : '1px',
                }}
                // onClick={()=> setMeetingModal(true)}
                onClick={() => {
                  const meetingId = singleApptData?.id;
                  window.open(`/auth/meeting/${meetingId}`, '_blank');
                }}
              >
                {singleApptData.telehealth_status === 'Video' && (
                  <>
                    <VideocamIcon style={{ fontSize: '17px' }} /> Video Meeting
                  </>
                )}
                {singleApptData.telehealth_status === 'Audio' && (
                  <>
                    <MicIcon style={{ fontSize: '17px' }} /> Audio Meeting
                  </>
                )}
              </Button>
            ) : null}
            {/* CSS keyframes for blinking */}
            <style>
              {`
          @keyframes blinking-border {
            0%, 100% { border-color: #4fb6bb; }
            50% { border-color: transparent; }
          }
        `}
            </style>
          </Box>
        }
        open={apptModal}
        close={handleClose}
      >
        <Box sx={tabBox}>
          <Tabs value={select} onChange={handleChange} aria-label="simple appt">
            {tabs
              ?.filter((j) => j?.isShow)
              ?.map((v, i) => (
                <Tab label={v?.label} value={i} />
              ))}
          </Tabs>
        </Box>
        {/* 
          AUTHOR: RIZWAN ULLAH
          filter applied because showing on issue 
          like on tab click moving to other condition
        */}
        {tabs
          ?.filter((j) => j?.isShow)
          ?.map((v, i) => (
            <TabPanel value={select} index={i}>
              {v?.TabPanel}
            </TabPanel>
          ))}
      </MuiSideModal>
      <Snackbar
        sx={{
          '.MuiSnackbarContent-root': {
            backgroundColor: '#5fc024',
          },
        }}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={openSnack}
        autoHideDuration={5000}
        onClose={handleSnackClose}
        message={watch('patient_id')?.comment}
      />
    </>
  );
};

export default AddUpdateAppt;
