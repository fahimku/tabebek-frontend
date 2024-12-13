import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSearchInvoicePatient } from 'src/features/billing/config/BillingApi';

const SearchInvoicePatient = ({ fetchData, isClear }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { invoicePatientList } = useSelector((state) => state.BillingSlice);
  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isClear) {
      setSearch('');
      setSearchObj(null);
    }
  }, [isClear]);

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
          GetSearchInvoicePatient({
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
      <MuiAutoComplete
        innerRef={searchRef}
        name="patient_id"
        label={t('patient')}
        placeholder={t('search_patient_by_placeholder')}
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
      />
    </>
  );
};

export default SearchInvoicePatient;
