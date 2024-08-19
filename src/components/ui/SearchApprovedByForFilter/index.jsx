import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetApprovedBy } from 'src/features/billing/config/BillingApi';
import { t } from 'i18next';

const SearchApprovedByForFilter = ({ approveByObj, onObjChange, modName, isClear, handleKeyDown }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { approveByList } = useSelector((state) => state.BillingSlice);
  const [search, setSearch] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isClear) {
      setSearch('');
      searchRef.current = '';
    }
  }, [isClear]);

  const handleSearchBy = (newValue) => {
    setLoading(false);
    onObjChange(newValue || '');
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
        label={t('approved_by')}
        placeholder={t('choose')}
        loading={loading}
        list={approveByList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        handleKeyDown={(e) => handleKeyDown(e)}
        value={approveByObj}
        changehandler={(newValue) => handleSearchBy(newValue)}
        onOpen={() => handleList()}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

SearchApprovedByForFilter.propTypes = {
  modName: PropTypes.string,
  pObj: PropTypes.object,
  onObjChange: PropTypes.func,
  isClear: PropTypes.bool,
};

SearchApprovedByForFilter.defaultProps = {
  pObj: null,
  modName: '',
  isClear: false,
  onObjChange: () => null,
};

export default SearchApprovedByForFilter;
