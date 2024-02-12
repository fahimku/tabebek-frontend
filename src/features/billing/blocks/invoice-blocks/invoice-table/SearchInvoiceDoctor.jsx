import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetBranchPractitioners } from 'src/features/billing/config/BillingApi';

const SearchInvoiceDoctor = ({ fetchData, isClear }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { branchPractitionersList } = useSelector((state) => state.BillingSlice);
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
    fetchData(newValue?.id || '');
  };

  //  call debounce callback for search
  // const handlePatientSearch = React.useCallback(
  //   debounceFunc(() => {
  //     setLoading(true);
  //     return dispatch(
  //       GetSearchInvoicePatient({
  //         search: searchRef.current,
  //       })
  //     )
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data?.success) {
  //           setLoading(false);
  //         }
  //       });
  //   }, 1000),
  //   []
  // );

  const handleList = () => {
    if (branchPractitionersList?.length === 0) {
      setLoading(true);
      dispatch(GetBranchPractitioners())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };

  return (
    <>
      <MuiAutoComplete
        innerRef={searchRef}
        name="staff_id"
        label="Practitioner"
        placeholder="Choose"
        loading={loading}
        list={branchPractitionersList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        // handleKeyDown={(e) => handlePatientSearch(e)}
        value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        onOpen={() => handleList()}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

export default SearchInvoiceDoctor;
