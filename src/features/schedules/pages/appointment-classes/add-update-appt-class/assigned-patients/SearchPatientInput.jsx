import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { Autocomplete, CircularProgress, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { FindPatient } from 'src/features/billing/config/BillingApi';

const SearchPatientInput = ({ fetchData }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { invoicePatientList } = useSelector((state) => state.BillingSlice);
  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  const handlePatient = (newValue) => {
    setLoading(false);
    setSearchObj(newValue);
    if (fetchData) fetchData(newValue?.id);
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
        options={invoicePatientList}
        sx={{
          fieldset: {
            border: 'none',
          },
        }}
        getOptionLabel={(option) => option?.name || ''}
        // getOptionDisabled={getOptionDisabled}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        loading={loading}
        inputValue={search || ''}
        onInputChange={(_, value) => {
          searchRef.current = value;
          setSearch(value);
        }}
        value={searchObj}
        onChange={(_, data) => handlePatient(data)}
        handleKeyDown={(e) => handlePatientSearch(e)}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            size="small"
            placeholder="search patient by name/ MRN/ Phone/ ID"
            // error={formik.touched.rows?.[index]?.account && Boolean(formik.errors.rows?.[index]?.account)}
          />
        )}
      />
    </>
  );
};

export default SearchPatientInput;

{
  /* <MuiAutoComplete
  innerRef={searchRef}
  name="patient_id"
  label=""
  placeholder="search patient by name/ MRN/ Phone/ ID"
  loading={loading}
  list={invoicePatientList}
  isOptionEqualToValue={(option, value) => option.id === value.id}
  getOptionLabel={(option) => option?.name || ''}
  inputValue={search}
  onInputChange={(newValue) => {
    searchRef.current = newValue;
    setSearch(newValue);
  }}
  handleKeyDown={(e) => handlePatientSearch(e)}
  value={searchObj}
  changehandler={(newValue) => handlePatient(newValue)}
  endIcon={loading && <CircularProgress color="inherit" size={20} />}
/> */
}
