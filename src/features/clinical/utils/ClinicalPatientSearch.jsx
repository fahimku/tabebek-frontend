import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetAptClinic, SearchClinicalPatient } from '../config/ClinicalApi';
import { handleFilterObj } from '../config/ClinicalSlice';

const ClinicalPatientSearch = ({ control, setValue }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { clinicalPList, filterObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [loading, setLoading] = useState(false);

  const body = {
    staff_id: userData?.id || '',
    start_date: getDateFormate(filterObj.start_date) || '',
    end_date: getDateFormate(filterObj.end_date) || '',
    patient_id: filterObj.search?.id || '',
    appointment_status: filterObj?.appointment_status === 'Total Patients' ? '' : filterObj?.appointment_status || '',
    start_point: 0,
    limit: 20,
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        return dispatch(
          SearchClinicalPatient({
            staff_id: userData?.id,
            start_date: getDateFormate(filterObj.start_date) || '',
            end_date: getDateFormate(filterObj.end_date) || ''  ,
            search: searchRef.current,
          })
        ).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    [filterObj]
  );

  const handlePatient = (newValue) => {
    setLoading(false);

    setValue('patient_id', newValue || '');
    dispatch(
      handleFilterObj({
        value: newValue || '',
        check: 'search',
      })
    );
    body.patient_id = newValue?.id || '';
    // dispatch(GetAptClinic(body));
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
        isRequired={false}
        list={clinicalPList}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => pName(option) || ''}
        onInputChange={(newValue) => (searchRef.current = newValue)}
        handleKeyDown={(e) => handlePatientSearch(e)}
        // value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
        control={control}
        rules={{
          required: false,
        }}
      />
    </>
  );
};

export default ClinicalPatientSearch;
