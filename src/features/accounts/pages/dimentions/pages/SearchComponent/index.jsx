import React, { useState } from 'react';
import { TextField, Grid, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';

import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';

const SearchInput = ({ data, onSearch, sx, setExpandedRows, placeholder }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandAll, setExpandAll] = useState(false);

  const handleSearchChange = (event) => {
    const term = event.target.value;
    setSearchTerm(term);

    if (onSearch) {
      const results = performSearch(data, term);
      onSearch(results);
    }
    if (term.length === 0) setExpandedRows({});
  };

  // Recursive search function
  const performSearch = (items, term) => {
    let results = [];

    items.forEach((item) => {
      // Check if the item matches the search term
      if (
        item.name.toString().toLowerCase().includes(term.toLowerCase()) ||
        item.code.toString().toLowerCase().includes(term.toLowerCase())
      ) {
        results.push(item);
      }

      // Recursively search in child items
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
      // Expand all rows
      data.forEach((e) => {
        updatedRows[e.id] = true;
      });
    }

    setExpandedRows(updatedRows);
  };

  const Button = styled(IconButton)(({ theme }) => ({
    color: theme.palette.gray.light,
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
        {/* </Grid> */}
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          placeholder={placeholder}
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
        <Button sx={{ border: '1px solid ' }} onClick={() => expandCheckChanged(!expandAll)} size="small">
          {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
        </Button>
      </Grid>
    </Grid>
  );
};

export default SearchInput;
