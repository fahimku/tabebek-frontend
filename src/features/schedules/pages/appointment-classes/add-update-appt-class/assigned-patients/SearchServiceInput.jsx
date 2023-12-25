import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Autocomplete, CircularProgress, InputAdornment, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { BillServicePackages } from '../../../appointments/config/AppointmentApi';
import { ApptClassServiceSearch } from '../../config/ApptClassApi';
import { useSelector } from 'react-redux';
import { handlePatientJson } from '../../config/ApptClassSlice';

const SearchServiceInput = ({ row, handleData }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');

  const { classApptFormData } = useSelector((state) => state?.ApptClassSlice);

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchList, setSearchList] = useState([]);

  const body = {
    search: searchRef,
    practitioner_id: classApptFormData?.docId || '',
    classification_id: classApptFormData?.classificationId || '',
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
        return dispatch(ApptClassServiceSearch(body))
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
        ref={searchRef}
        disableClearable={true}
        options={searchList}
        sx={{
          fieldset: {
            border: 'none',
          },
        }}
        getOptionLabel={(option) =>
          `${option?.service_code || ''} - ${option?.service_description_english || ''}` || ''
        }
        isOptionEqualToValue={(option, value) => option.id === value.id}
        loading={loading}
        inputValue={search || ''}
        onInputChange={(_, value) => {
          searchRef.current = value;
          setSearch(value);
        }}
        value={row}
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
          return <TextField {...params} variant="outlined" size="small" placeholder="Search Service" />;
        }}
      />
    </>
  );
};

export default SearchServiceInput;
