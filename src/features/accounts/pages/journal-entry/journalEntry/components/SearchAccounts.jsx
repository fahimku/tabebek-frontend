import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, CircularProgress } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSearchInvoicePatient } from 'src/features/billing/config/BillingApi';
import { GetAccountBySearch } from '../../config/JournalApi';
import { GetAllAccounts } from 'src/features/accounts/config/AccountsApi';
import { useParams } from 'react-router-dom';

const SearchAccounts = ({ fetchData, newList, setValueForEdit,setValue }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  //   const { invoicePatientList } = useSelector((state) => state.BillingSlice);

  const { accountsList } = useSelector((state) => state.AccountsSlice);

  const [search, setSearch] = useState();
  const [searchObj, setSearchObj] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchList, setSearchList] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    setSearchList(newList);
  }, [newList]);
 



  const handleAccount = (newValue) => {
    setLoading(false);
    setSearchObj(newValue); 
    if (fetchData) fetchData(newValue?.id);
  };

  useEffect(() => {
    if (id) {  
      setSearchObj(setValue);
    }
  }, [setValue, id]);
 
 

  return (
    <>
      <Box
        sx={{
          width: '100%',
          '.MuiAutocomplete-root': {
            width: '100%',
            '& .MuiInput-root': {
              border: 'none !important', // Remove the border
            },
            '& .MuiInputBase-root': {
              borderRadius: '0 !important', // Remove any border-radius if present
              borderColor: 'white !important', // Set the border color to white
            },
          },
        }}
      >
        <MuiAutoComplete
          fullWidth
          innerRef={searchRef}
          name="account_id"
          // label="Patient"
          placeholder="Search Account..."
          // placeholder={t('Sub Classification')}
          loading={loading}
          list={accountsList}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          // getOptionLabel={(option) => option?.english_name || ''}
          inputValue={search}
          onInputChange={(newValue) => {
            searchRef.current = newValue;
            setSearch(newValue);
          }}
          getOptionLabel={(option) => `${option?.account_code || ''}  ${option?.english_name || ''} ` || ''}
          // handleKeyDown={(e) => handleSearch(e)}
          value={searchObj}
           changehandler={(newValue) => handleAccount(newValue)}
          endIcon={loading && <CircularProgress color="inherit" size={20} />}
        />
      </Box>
    </>
  );
};

export default SearchAccounts;
