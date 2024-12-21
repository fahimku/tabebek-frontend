import React, { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import { debounce } from 'lodash';

const SearchBar = ({ onSearch, clearQuery, ...props }) => {
  const [query, setQuery] = useState('');

  // Debounce the search function with a delay of 500 milliseconds
  const debouncedSearch = debounce((searchQuery) => {
    // Call the API or perform the search operation
    onSearch(searchQuery);
  }, 500);

  useEffect(() => {
    // Ensure that the search is only triggered after the user stops typing for 500 milliseconds
    debouncedSearch(query);
    // Cleanup the debounce function on component unmount
    return () => debouncedSearch.cancel();
  }, [query]);

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  useEffect(() => {
    // Clear the query when clearQuery is called from the parent component
    setQuery('');
  }, [clearQuery]);

  return (
    <TextField
      {...props}
      InputLabelProps={{
        shrink: true,
      }}
      size="small"
      type="text"
      value={query}
      onChange={handleInputChange}
      fullWidth
      focused
      variant="outlined"
    />
  );
};

export default SearchBar;
