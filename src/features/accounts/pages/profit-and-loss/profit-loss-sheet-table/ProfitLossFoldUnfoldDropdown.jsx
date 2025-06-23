import React, { useState } from 'react';
import { Menu, MenuItem, Button, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDispatch, useSelector } from 'react-redux';
import { handleProfitLossFilters } from '../config/ProfitAndLossSlice';
import CheckIcon from '@mui/icons-material/Check';

const filterOptions = [
  { key: 'include_draft', label: 'Include Draft Entries' },
  { key: 'show_hierarchy', label: 'Hierarchy and Subtotals' },
  { key: 'unfold_all', label: 'Unfold All' },
  { key: 'hide_zero', label: 'Hide lines at 0' },
];

const ProfitLossFoldUnfoldDropdown = ({ fetchList }) => {
  const dispatch = useDispatch();
  const { profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const selectedKeys = profitLossFilters?.filterKeys || [];
  const [anchorEl, setAnchorEl] = useState(null);

  const toggleOption = (key) => {
    const updated = selectedKeys.includes(key) ? selectedKeys.filter((k) => k !== key) : [...selectedKeys, key];
    console.log({ updated });

    dispatch(
      handleProfitLossFilters({
        check: 'changeValue',
        name: 'filterKeys',
        value: updated,
      })
    );
    if (key === 'include_draft' && updated?.includes('include_draft')) {
      fetchList(updated?.includes('include_draft'));
    }
  };

  return (
    <Box display="flex" alignItems="center">
      <Button
        variant="outlined"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        // endIcon={<ExpandMoreIcon />}
        sx={{
          //   border: '1px solid #ccc',
          //   textTransform: 'none',
          //   px: 2,
          //   py: 0.75,
          //   fontWeight: 500,
          //   fontSize: 14,
          //   bgcolor: '#f0f0f0',
          width: '100%',
          height: '2.5rem',
        }}
      >
        Options: Posted Entries Only
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{ dense: true }}
        PaperProps={{
          sx: {
            border: '1px solid #ccc',
            minWidth: '220px',
          },
        }}
      >
        {filterOptions.map((option) => (
          <MenuItem key={option.key} onClick={() => toggleOption(option.key)}>
            <Box display="flex" alignItems="center" gap={1}>
              {selectedKeys.includes(option.key) ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
              {option.label}
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default ProfitLossFoldUnfoldDropdown;
