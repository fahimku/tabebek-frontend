import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchApptPatient } from '../config/AddUpdateApptApi';

const ApptPatientSearch = ({ control }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { apptPatientSearchList } = useSelector((state) => state.AddUpdateApptSlice);
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  const handlePatient = (newValue) => {
    setLoading(false);
    setSearchObj(newValue);
    // if (fetchData) fetchData(newValue);
  };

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

  const pName = (i) =>
    i?.patient_mrn
      ? `${i?.patient_mrn} - ${i?.first_name || ''} ${i?.middle_name || ''} ${i?.family_name || ''} | ${i?.iqama_id_no} | ${i?.phone}`
      : '';

  //21 | Norah Salman Alkthiry | 1102114822 | 966558991450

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
        value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
        control={control}
        rules={{
          required: true,
        }}
      />
    </>
  );
};

export default ApptPatientSearch;
