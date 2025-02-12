import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { FindPatient } from 'src/features/billing/config/BillingApi';
import { handlePatientJson } from '../../config/ApptClassSlice';
import { toast } from 'react-toastify';

const SearchPatientInput = ({ row, index, viewOnly }) => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);

  const searchRef = useRef('');

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchList, setSearchList] = useState([]);

  const handlePatient = (newValue) => {
    console.log('hello'); // Removed extra comma

    setLoading(false);

    if (assignPatientJson.some((value) => value.patientData?.id === newValue.id)) {
      toast.warn('Patient is already existing!'); // Changed 'patient' to 'Patient'
      return; // Added return statement to exit the function
    }

    dispatch(
      handlePatientJson({
        check: 'patientData',
        newObj: newValue,
        index, // Assuming 'index' is defined elsewhere in your code
      })
    );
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

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
  //         option?.family_name || ''
  //       }  ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  return (
    <>
      {viewOnly ? (
        pName(row?.patientData)
      ) : (
        <Autocomplete
          fullWidth
          ref={searchRef}
          disableClearable={true}
          disabled={viewOnly || false}
          options={searchList}
          sx={{
            fieldset: {
              border: 'none',
            },
          }}
          getOptionLabel={(option) => pName(option)}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          loading={loading}
          inputValue={search || ''}
          onInputChange={(_, value) => {
            searchRef.current = value;
            setSearch(value);
          }}
          value={row?.patientData}
          onChange={(_, data) => handlePatient(data)}
          renderInput={(params) => {
            params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
            params.InputProps.endAdornment = (
              <>
                <InputAdornment position="end">
                  {loading && <CircularProgress color="inherit" size={20} />}
                </InputAdornment>
                {params.InputProps.endAdornment}
              </>
            );
            return (
              <TextField
                {...params}
                variant="outlined"
                size="small"
                placeholder="Search patient by name/ MRN/ Phone/ ID"
              />
            );
          }}
        />
      )}
    </>
  );
};

export default SearchPatientInput;
