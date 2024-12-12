import React, { useState, useMemo } from 'react';
import { Autocomplete, Checkbox, TextField, MenuItem, ListItemText, Box } from '@mui/material';
import { FixedSizeList } from 'react-window';

const generateOptions = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    value: `option${i + 1}`,
    label: `Option ${i + 1}`,
  }));
};

const options = generateOptions(300);

export default function MultiSelectWithVirtualization() {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const isAllSelected = selectedOptions.length === options.length;

  const visibleOptions = useMemo(() => [{ label: 'Select All' }, ...options], [options]);

  const handleSelectAllToggle = () => {
    if (isAllSelected) {
      setSelectedOptions([]); // Unselect all items
    } else {
      setSelectedOptions(options); // Select all items
    }
  };

  const handleChange = (event, newValue) => {
    if (newValue.includes('Select All')) {
      handleSelectAllToggle(); // Toggle Select All
    } else {
      const selectedLabels = options.filter((o) => newValue.includes(o.label));
      setSelectedOptions(selectedLabels); // Update selected items based on user selection
    }
  };

  const ListboxComponent = React.forwardRef(({ children, ...props }, ref) => (
    <Box ref={ref} {...props}>
      <FixedSizeList height={250} width="100%" itemCount={children.length} itemSize={40}>
        {({ index, style }) => <div style={style}>{children[index]}</div>}
      </FixedSizeList>
    </Box>
  ));

  return (
    <Box sx={{ width: 300, margin: '20px auto' }}>
      <Autocomplete
        multiple
        disableCloseOnSelect
        options={visibleOptions.map((o) => o.label)}
        ListboxComponent={ListboxComponent}
        value={selectedOptions.map((o) => o.label)}
        onChange={handleChange}
        renderOption={(props, option, { selected }) => (
          <MenuItem {...props}>
            <Checkbox
              checked={
                option === 'Select All'
                  ? isAllSelected
                  : selectedOptions.some((o) => o.label === option)
              }
            />
            <ListItemText primary={option} />
          </MenuItem>
        )}
        renderInput={(params) => <TextField {...params} label="Search or Select..." />}
      />
    </Box>
  );
}
