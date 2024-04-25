import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleAppointmentData, handleBillPackageService } from '../../config/AppointmentSlice';
import { PatientApptCheck, SearchPatient } from '../../config/AppointmentApi';
import { t } from 'i18next';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';
import PatientFileCheckModal from './blocks/PatientFileCheckModal';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SearchAptPatient = ({ consultationService }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { state } = useLocation();
  const { singleAppointment, appointmentData, searchPatientList, aptLoading } = useSelector(
    (state) => state.AppointmentSlice
  );
  const [search, setSearch] = useState();
  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');

  useEffect(() => {
    if (state?.iqama_id_no) {
      dispatch(
        SearchPatient({
          search: state?.iqama_id_no,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handlePatient(data?.data[0]);
          }
        });
    }
  }, []);

  const isPatientavailed = (pId) => {
    const body = {
      start_time: appointmentData?.start_time?.start_time || appointmentData?.start_time,
      end_time: appointmentData?.end_time,
      appointment_id: singleAppointment?.id || '',
      appointment_date: getDateFormate(new Date(appointmentData?.appointment_date)),
      patient_id: pId,
    };
    if (appointmentData?.appointment_date && appointmentData?.start_time && pId) {
      dispatch(PatientApptCheck(body));
    }
  };

  const handlePatient = (newValue) => {
    var current_date = new Date(appointmentData?.appointment_date).getTime();
    var exp_date = new Date(newValue?.expiry_date).getTime();
    // console.log(newValue?.bill_type !== "Cash" && current_date < exp_date);

    isPatientavailed(newValue?.id);

    setLoading(false);
    if (!newValue) {
      dispatch(
        handleAppointmentData({
          check: 'patient',
          value: null,
        })
      );
      return;
    }
    if (newValue?.iqama_id_no && newValue?.country_id && newValue?.phone) {
      if (newValue?.bill_type !== 'Cash' && current_date > exp_date) {
        dispatch(
          handleAppointmentData({
            check: 'patientBillType',
            value: 'Cash',
          })
        );
        toast.warn('Insurance expired.');
      } else {
        dispatch(
          handleAppointmentData({
            check: 'patientBillType',
            value: newValue?.bill_type,
          })
        );
      }

      setSearch(newValue);
      dispatch(
        handleAppointmentData({
          check: 'patient',
          value: newValue,
        })
      );
      dispatch(
        handleBillPackageService({
          check: 'remove',
          item: consultationService,
        })
      );
      dispatch(
        handleBillPackageService({
          check: 'empty',
          item: consultationService,
        })
      );
      dispatch(
        handleAppointmentData({
          check: 'chargeConsultation',
          value: false,
        })
      );
      dispatch(
        handleAppointmentData({
          check: 'allowSms',
          value: Number(newValue?.allow_sms),
        })
      );
    } else {
      setSearch('');
      setEmptyPatientId(newValue?.id);
      // toast.warn('Please complate patient file first.');
      setShow2(true);
    }
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      setLoading(true);
      return dispatch(
        SearchPatient({
          search: searchRef.current,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }, 1000),
    []
  );

  return (
    <>
      <MuiAutoComplete
        label={t('patient_name')}
        ref={searchRef}
        name="patient_id"
        placeholder="Search patient by Name/MRN/Phone/ID"
        loading={aptLoading}
        disabled={singleAppointment?.id ? true : false}
        list={searchPatientList}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        handleKeyDown={(e) => handlePatientSearch(e)}
        value={appointmentData?.patient_id}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
      <PatientFileCheckModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />
    </>
  );
};

export default SearchAptPatient;
