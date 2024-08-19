import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetCreateBy } from 'src/features/billing/config/BillingApi';
import { t } from 'i18next';

const SearchCreatedByForFilter = ({ createByObj, onObjChange, modName, isClear, handleKeyDown }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { createByList } = useSelector((state) => state.BillingSlice);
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
        label={t('created_by')}
        placeholder={t('choose')}
        loading={loading}
        list={createByList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => {
          searchRef.current = newValue;
          setSearch(newValue);
        }}
        handleKeyDown={(e) => handleKeyDown(e)}
        value={createByObj}
        changehandler={(newValue) => handleSearchBy(newValue)}
        onOpen={() => handleList()}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
      />
    </>
  );
};

SearchCreatedByForFilter.propTypes = {
  modName: PropTypes.string,
  pObj: PropTypes.object,
  onObjChange: PropTypes.func,
  isClear: PropTypes.bool,
};

SearchCreatedByForFilter.defaultProps = {
  pObj: null,
  modName: '',
  isClear: false,
  onObjChange: () => null,
};

export default SearchCreatedByForFilter;
