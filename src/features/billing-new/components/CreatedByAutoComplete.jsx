import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetCreateBy } from 'src/features/billing/config/BillingApi';

const CreatedByAutoComplete = ({ createByObj, fetchData, modName, isClear }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { createByList } = useSelector((state) => state.BillingSlice);
  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isClear) {
      setSearch('');
      setSearchObj(null);
    }
    if (createByObj) {
      // searchRef.current = createByObj?.name;
      // setSearch(createByObj?.name);
      setSearchObj(createByObj);
    }
  }, [isClear, createByObj]);

  const handleSearchBy = (newValue) => {
    setLoading(false);
    setSearchObj(newValue);
    fetchData(newValue?.id || '');
  };

  const handleList = () => {
    if (createByList?.length === 0) {
      setLoading(true);
      dispatch(
        GetCreateBy({
          module: modName,
          type: 'created by',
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
        name="created_by_id"
        label="Created By"
        placeholder="Choose"
        loading={loading}
        list={createByList || []}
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

export default CreatedByAutoComplete;
