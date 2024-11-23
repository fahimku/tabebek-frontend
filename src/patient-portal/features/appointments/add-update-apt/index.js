import { Box, Tab, Tabs, Button } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptDetails from './appt-details/ApptDetails';

import { useForm } from 'react-hook-form';
import moment from 'moment';
import { handleApptData } from './config/AddUpdateApptSlice';
import { fTimeString } from 'src/utils/formatTime';
import { SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import { t } from 'i18next';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { handleOpenAptModel, handleSingleAptModelData } from '../config/PatientAptSlice';
import {
  GetAptServiceType,
  GetAptTypes,
  GetPatientAptStatus,
  GetPractitionerList,
  GetPractitionerSpecialty,
} from '../config/PatientAptApi';
import VideocamIcon from '@mui/icons-material/Videocam';
import MicIcon from '@mui/icons-material/Mic';

const AddPatientUpdateApt = ({ fetchList }) => {
  const dispatch = useDispatch();
  const newApptFetch = useRef(false);

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { patientData } = useSelector((state) => state.PatientAuthSlice);
  const { openAptModel, singleAptModelData, practitionerRosterInfo } = useSelector((state) => state.PatientAptSlice);
  const { aptStatusList, aptTypeList, aptServiceTypeList } = useSelector((state) => state.PatientAptSlice);

  const { appointment_information } = roleHasPermissionList;
  const { handleSubmit, control, reset, setValue, watch, getValues, formState, setError, clearErrors } = useForm({
    defaultValues: {
      appointment_id: '',
      date: new Date(),
      till_date: moment(new Date()),
      speciality_id: '',
      sub_speciality_id: '',
      patient_id: patientData?.id || '',
      business_unit_id: patientData?.business_unit_information?.id || '',
      patient_mrn: patientData?.patient_mrn || '',
      patient_type: '',
      patient_name: '',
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
      iqama_id_no: patientData?.iqama_id_no || '',
      telehealth_status: 'In Person',
    },
  });

  const [select, setSelect] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  const updateApptApi = () => {
    setValue('patient_type', singleAptModelData?.patient_type || '');
    setValue('start_time', fTimeString(singleAptModelData?.start_time));
    setValue('duration', singleAptModelData?.duration);
    setValue('end_time', fTimeString(singleAptModelData?.end_time));
    setValue('date', singleAptModelData?.appointment_date);
    setValue('comment', singleAptModelData?.comment);
    setValue('patient_id', singleAptModelData?.patient_id || '');
    setValue('business_unit_id', singleAptModelData?.business_unit_id || '');
    setValue('patient_mrn', singleAptModelData?.patient_mrn || '');
    setValue('visit_type', singleAptModelData?.visit_type || '');
    setValue('telehealth_status', singleAptModelData?.telehealth_status || '');
  };

  const addAppApi = () => {
    setValue('patient_type', patientData?.bill_type);
    setValue('patient_id', patientData?.id);
    setValue('patient_mrn', patientData?.patient_mrn);
    setValue('date', moment());
    setValue('visit_type', 'standard');

    setValue('start_time', moment(practitionerRosterInfo?.start_time, 'HH:mm:ss').format('hh:mm A'));
    setValue('duration', '15');
    setValue('end_time', moment(practitionerRosterInfo?.start_time, 'HH:mm:ss').add(15, 'minutes').format('hh:mm A'));

    dispatch(GetPractitionerList(patientData?.business_unit_id || ''))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          const docData = data?.data && data?.data.length > 0 && data?.data[0];
          setValue('staff_id', docData);

          dispatch(
            GetPractitionerSpecialty({
              business_unit_id: patientData?.business_unit_id || '',
              date: moment().format('DD-MM-YYYY') || '',
              practitioner_id: (docData && docData?.id) || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                const spData = data?.data && data?.data.length > 0 && data?.data[0];
                setValue('speciality_id', spData);
              }
            });
        }
      });
  };

  useEffect(() => {
    if (newApptFetch.current) return;
    newApptFetch.current = true;

    if (!aptTypeList || aptTypeList.length === 0) {
      dispatch(GetAptTypes())
        ?.unwrap()
        .then(({ data }) => {
          setValue(
            'appointment_type',
            singleAptModelData ? singleAptModelData?.appt_type_information || '' : data?.data[0] || null
          );
        });
    } else {
      setValue(
        'appointment_type',
        singleAptModelData ? singleAptModelData?.appt_type_information || '' : aptTypeList[0] || null
      );
    }
    if (!aptStatusList || aptStatusList.length === 0) {
      dispatch(GetPatientAptStatus('Create Appointment'))
        ?.unwrap()
        .then(({ data }) => {
          setValue(
            'appointment_status',
            singleAptModelData ? singleAptModelData?.appt_status_information || '' : data?.data[0] || null
          );
        });
    } else {
      setValue(
        'appointment_status',
        singleAptModelData ? singleAptModelData?.appt_status_information || '' : aptStatusList[0] || null
      );
    }
    if (!aptServiceTypeList || aptServiceTypeList.length === 0) {
      dispatch(GetAptServiceType())
        ?.unwrap()
        .then(({ data }) => {
          setValue(
            'service_type',
            singleAptModelData ? singleAptModelData?.service_type_information || '' : data?.data[0] || null
          );
        });
    } else {
      setValue(
        'service_type',
        singleAptModelData ? singleAptModelData?.service_type_information || '' : aptServiceTypeList[0] || null
      );
    }

    if (singleAptModelData) {
      updateApptApi();
    } else {
      addAppApi();
    }
  }, []);

  useEffect(() => {
    const checkTime = () => {
      if (singleAptModelData?.start && singleAptModelData?.start_time) {
        // Get date from singleApptData.start and time from singleApptData.start_time
        const appointmentDate = new Date(singleAptModelData?.start);
        const [hours, minutes, seconds] = singleAptModelData?.start_time?.split(':').map(Number);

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
  }, [singleAptModelData?.start, singleAptModelData?.start_time]);

  const handleAptTab = (newValue) => {
    setSelect(newValue);
  };

  const handleBillTab = (newValue) => {
    setSelect(newValue);
    dispatch(
      handleApptData({
        check: 'fillData',
        newData: getValues(),
      })
    );
  };

  const handleClose = () => {
    dispatch(handleOpenAptModel(false));
    dispatch(handleSingleAptModelData(null));
  };

  const handleInsCreditTab = (newValue) => {
    setSelect(newValue);
    if (watch('patient_type') === 'Insurance') {
      dispatch(SinglePatientInsurance(watch('patient_id')?.id));
    }
  };

  const handleChange = (_, newValue) => {
    switch (newValue) {
      case 0:
        handleAptTab(newValue);
        break;
      case 1:
        handleBillTab(newValue);
        break;
      case 2:
        handleInsCreditTab(newValue);
        break;
      case 3:
        setSelect(3);
        break;
      case 4:
        setSelect(4);
        break;
    }
  };

  let isapptEdit = !appointment_information?.edit;

  const tabs = [
    {
      label: t('details'),
      TabPanel: (
        <ApptDetails
          handleSubmit={handleSubmit}
          control={control}
          fetchList={fetchList}
          reset={reset}
          setValue={setValue}
          watch={watch}
          getValues={getValues}
          setError={setError}
          clearErrors={clearErrors}
          isapptEdit={isapptEdit}
        />
      ),
      isShow: true,
    },
  ];

  return (
    <>
      <MuiSideModal
        width={50}
        title={
          <Box>
            <span>
              {t(singleAptModelData ? 'update_appointment' : 'create_appointment')} {singleAptModelData && ' - '}
              {singleAptModelData?.appointment_id}
            </span>

            {singleAptModelData?.telehealth_status === 'Video' || singleAptModelData?.telehealth_status === 'Audio' ? (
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
                  const meetingId = singleAptModelData?.id;
                  window.open(`/patient-auth/meeting/${meetingId}`, '_blank');
                }}
              >
                {singleAptModelData.telehealth_status === 'Video' && (
                  <>
                    <VideocamIcon style={{ fontSize: '17px' }} /> Video Meeting
                  </>
                )}
                {singleAptModelData.telehealth_status === 'Audio' && (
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
        open={openAptModel}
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
          AUTHOR: ISRAIL GULZAR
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
    </>
  );
};

export default AddPatientUpdateApt;
