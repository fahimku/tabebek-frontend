import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetApprovedBy } from 'src/features/billing/config/BillingApi';

const SearchApprovedBy = ({ fetchData, modName, isClear }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { approveByList } = useSelector((state) => state.BillingSlice);
  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isClear) {
      setSearch('');
      setSearchObj(null);
    }
  }, [isClear]);

  const handleSearchBy = (newValue) => {
    setLoading(false);
    setSearchObj(newValue);
    fetchData(newValue?.id || '');
  };

  const handleList = () => {
    if (approveByList?.length === 0) {
      setLoading(true);
      dispatch(
        GetApprovedBy({
          module: modName,
          type: 'approved by',
        })
      )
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
        name="approved_by_id"
        label="Approved By"
        placeholder="Choose"
        loading={loading}
        list={approveByList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        // handleKeyDown={(e) => handleSearchBySearch(e)}
        value={searchObj}
        changehandler={(newValue) => handleSearchBy(newValue)}
        onOpen={() => handleList()}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

export default SearchApprovedBy;
