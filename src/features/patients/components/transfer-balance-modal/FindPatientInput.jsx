import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { FindPatient } from 'src/features/billing/config/BillingApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const FindPatientInput = ({ name, label, setPatient, control }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [pObj, setPObj] = useState(null);
  const [searchList, setSearchList] = useState([]);

  const handlePatient = (newValue) => {
    setLoading(false);
    setPObj(newValue);
    setPatient(newValue);
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        return dispatch(
          FindPatient({
            search: searchRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setSearchList(data?.data);
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handlePatientName = (option) =>
    option
      ? `${option?.patient_mrn || ''} ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        }`
      : '';

  return (
    <>
      <MuiAutoComplete
        innerRef={searchRef}
        name={name}
        label={label}
        isRequired={true}
        placeholder="Search patient by name/ MRN/ Phone/ ID"
        loading={loading}
        list={searchList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => handlePatientName(option)}
        inputValue={search || ''}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        handleKeyDown={(e) => handlePatientSearch(e)}
        value={pObj}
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

export default FindPatientInput;
