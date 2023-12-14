import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { BillServicePackages } from '../../../appointments/config/AppointmentApi';

const SearchServiceInput = ({ row, handleData }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchList, setSearchList] = useState([]);

  const body = {
    patient_id: '',
    bill_type: '',
    start_point: 0,
    limit: 10000,
    type: 'Service',
    search: searchRef,
    classification_id: '',
    sub_classification_id: '',
    service_type_id: null,
    sub_specialty_id: null,
    practitioner_id: '',
    unique_id: '',
  };

  const handleService = (newValue) => {
    setLoading(false);
    handleData(newValue);
  };

  //  call debounce callback for search
  const handleSearchService = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        body.search = searchRef.current;
        return dispatch(BillServicePackages(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setSearchList(data?.data);
              setLoading(false);
            } else {
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  return (
    <>
      <Autocomplete
        fullWidth
        options={searchList}
        sx={{
          fieldset: {
            border: 'none',
          },
        }}
        getOptionLabel={(option) => option?.name || ''}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        loading={loading}
        inputValue={search || ''}
        onInputChange={(_, value) => {
          searchRef.current = value;
          setSearch(value);
        }}
        value={row?.patientData}
        onChange={(_, data) => handleService(data)}
        renderInput={(params) => {
          params.inputProps.onKeyDown = (e) => handleSearchService(e);
          params.InputProps.endAdornment = (
            <>
              <InputAdornment position="end">
                {loading && <CircularProgress color="inherit" size={20} />}
              </InputAdornment>
              {params.InputProps.endAdornment}
            </>
          );
          return <TextField {...params} variant="outlined" size="small" placeholder="search Service" />;
        }}
      />
    </>
  );
};

export default SearchServiceInput;
