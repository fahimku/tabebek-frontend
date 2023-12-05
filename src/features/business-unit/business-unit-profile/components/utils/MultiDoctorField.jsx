import { Autocomplete, Checkbox, Chip, FormControlLabel, TextField } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option.name} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const CustomOptions = (props, option, { selected }) => {
  return (
    <li {...props}>
      <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
    </li>
  );
};

const MultiDoctorField = ({ check, doctor, handleDoctor }) => {
  const { selectedDoctorsList } = useSelector((state) => state.BusinessUnitProfileSlice);

  return (
    <>
      <Autocomplete
        multiple
        limitTags={1}
        size="small"
        options={selectedDoctorsList || []}
        disableCloseOnSelect
        value={doctor}
        onChange={(_, newValue) => handleDoctor(newValue)}
        renderTags={Tags}
        getOptionLabel={(option) => option?.name || ''}
        renderOption={CustomOptions}
        renderInput={(params) => (
          <TextField
            required={true}
            error={check}
            focused
            {...params}
            label="select practitioner"
            placeholder="multiple.."
          />
        )}
        sx={{
          '& .MuiAutocomplete-tag': {
            height: '100%',
            fontSize: '12px !important',
            '& .MuiChip-deleteIcon': {
              fontSize: '15px !important',
            },
          },
        }}
      />
    </>
  );
};

export default MultiDoctorField;
