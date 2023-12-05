import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { SearchUsedServices } from 'src/features/reports/config/ReportsApi';

const InvServiceSearch = ({ fetchData, bUintArr }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { searchUsedServicesList } = useSelector((state) => state.ReportsSlice);
  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  const handlePatient = (newValue) => {
    setLoading(false);
    setSearchObj(newValue);
    if (fetchData) fetchData(newValue?.service_code);
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        var arr2 = [];

        bUintArr?.map((item) => {
          arr2.push(item?.id);
        });
        setLoading(true);
        return dispatch(
          SearchUsedServices({
            search: searchRef.current,
            business_unit_id: arr2,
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
      <MuiAutoComplete
        innerRef={searchRef}
        name="search"
        label="Search Service"
        placeholder="search Service..."
        loading={loading}
        list={searchUsedServicesList}
        isOptionEqualToValue={(option, value) => option.service_code === value.service_code}
        getOptionLabel={(option) => `${option?.service_code} - ${option?.service_description_english}` || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        handleKeyDown={(e) => handlePatientSearch(e)}
        value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

export default InvServiceSearch;
