import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { TextField, Grid, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';

import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';

const SearchBar = forwardRef(({ data, onSearch, sx, setExpandedRows, placeholder }, ref) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandAll, setExpandAll] = useState(false);

  useImperativeHandle(ref, () => ({
    clearSearch() {
      setSearchTerm('');
      if (onSearch) onSearch([]);
      setExpandedRows({});
    },
  }));

  const handleSearchChange = (event) => {
    const term = event.target.value;
    setSearchTerm(term);

    if (onSearch) {
      const results = performSearch(data, term);
      onSearch(results);
    }
    if (term.length === 0) setExpandedRows({});
  };

  const performSearch = (items, term) => {
    let results = [];
    items.forEach((item) => {
      if (
        item.name.toString().toLowerCase().includes(term.toLowerCase()) ||
        item.code.toString().toLowerCase().includes(term.toLowerCase())
      ) {
        results.push(item);
      }``
      if (item.children && item.children.length > 0) {
        const childResults = performSearch(item.children, term);
        results = results.concat(childResults);
      }
    });
    return results;
  };

  const expandCheckChanged = (value) => {
    setExpandAll(value);
    const updatedRows = {};
    if (value) {
      data.forEach((e) => {
        updatedRows[e.id] = true;
      });
    }
    setExpandedRows(updatedRows);
  };

  const Button = styled(IconButton)(({ theme }) => ({
    color: theme.palette.grey[300],
    backgroundColor: `${theme.palette.primary.main} !important`,
    borderRadius: '5px',
  }));

  return (
    <Grid sx={{ alignItems: 'center', justifyContent: 'space-between' }} container spacing={2}>
      <Grid
        sx={{
          paddingBottom: '0.3125rem',
        }}
        item
        xs={8}
        md={6}
      >
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          placeholder={placeholder}
          focused
          sx={sx}
          fullWidth
          value={searchTerm}
          onChange={handleSearchChange}
          InputLabelProps={{
            shrink: true,
          }}
        />
      </Grid>
      <Grid item xs={1}>
        <Button onClick={() => expandCheckChanged(!expandAll)} size="small">
          {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
        </Button>
      </Grid>
    </Grid>
  );
});

export default SearchBar;
