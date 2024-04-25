import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchApptPatient } from '../config/AddUpdateApptApi';
import ApptInValidPatientModal from './ApptInValidPatientModal';

const ApptPatientSearch = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { apptPatientSearchList } = useSelector((state) => state.AddUpdateApptSlice);

  // const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);
  const [isShow, setShow] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        return dispatch(SearchApptPatient(searchRef.current)).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    []
  );

  const isPatientavailed = (pId) => {
    // const body = {
    //   start_time: appointmentData?.start_time?.start_time || appointmentData?.start_time,
    //   end_time: appointmentData?.end_time,
    //   appointment_id: singleAppointment?.id || '',
    //   appointment_date: getDateFormate(new Date(appointmentData?.appointment_date)),
    //   patient_id: pId,
    // };
    // if (appointmentData?.appointment_date && appointmentData?.start_time && pId) {
    //   dispatch(PatientApptCheck(body));
    // }
  };

  const handlePatient = (newValue) => {
    setLoading(false);
    var current_date = new Date(watch('date')).getTime();
    var exp_date = new Date(newValue?.expiry_date).getTime();

    isPatientavailed(newValue?.id);

    if (!newValue) return setValue('patient_id', null);
    else if (!newValue?.iqama_id_no && !newValue?.country_id && !newValue?.phone) {
      setEmptyPatientId(newValue?.id);
      setShow(true);
    } else {
      if (newValue?.bill_type !== 'Cash' && current_date > exp_date) {
        setValue('patient_type', 'Cash');
        toast.warn('Insurance expired.');
      } else {
        setValue('patient_type', newValue?.bill_type || '');
      }
      setValue('patient_id', newValue);
      // dispatch(
      //   handleBillPackageService({
      //     check: 'remove',
      //     item: consultationService,
      //   })
      // );
      // dispatch(
      //   handleBillPackageService({
      //     check: 'empty',
      //     item: consultationService,
      //   })
      // );
      // dispatch(
      //   handleAppointmentData({
      //     check: 'chargeConsultation',
      //     value: false,
      //   })
      // );
      // dispatch(
      //   handleAppointmentData({
      //     check: 'allowSms',
      //     value: Number(newValue?.allow_sms),
      //   })
      // );
    }
  };

  const pName = (i) =>
    i?.patient_mrn
      ? `${i?.patient_mrn} - ${i?.first_name || ''} ${i?.middle_name || ''} ${i?.family_name || ''} | ${i?.iqama_id_no} | ${i?.phone}`
      : '';

  return (
    <>
      <MuiAutoComplete
        name="patient_id"
        label="Patient"
        placeholder="Name/MRN/Phone/Iqama/ID"
        loading={loading}
        isRequired={true}
        list={apptPatientSearchList}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => pName(option) || ''}
        onInputChange={(newValue) => (searchRef.current = newValue)}
        handleKeyDown={(e) => handlePatientSearch(e)}
        // value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
        control={control}
        rules={{
          required: true,
        }}
      />

      {isShow && <ApptInValidPatientModal open={isShow} close={() => setShow(false)} emptyPatientId={emptyPatientId} />}
    </>
  );
};

export default ApptPatientSearch;
