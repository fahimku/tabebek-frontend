import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { FindPatient } from 'src/features/billing/config/BillingApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { fPatientName } from 'src/utils/formatPatientName';
import Label from 'src/components/Label';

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

  return (
    <>
      <MuiAutoComplete
        innerRef={searchRef}
        name={name}
        label={label}
        isRequired={true}
        placeholder={t('search_patient_by_placeholder')}
        loading={loading}
        list={searchList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
        getOptionLabel={(option) => fPatientName(option)}
        renderOption={(props, option, { inputValue }) => {
          return (
            <li {...props} key={option?.id}>
              <div>
                <div>
                  {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}
                  {option?.family_name || ''}
                </div>
                <div>
                  {option?.iqama_id_no || ''} | {option?.phone || ''}
                  {option?.patient_settings?.in_active && (
                    <Label variant="outlined" color="error" className="lableStyle">
                      Inactive
                    </Label>
                  )}
                </div>
              </div>
            </li>
          );
        }}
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
