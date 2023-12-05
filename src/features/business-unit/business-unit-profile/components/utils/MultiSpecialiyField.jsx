import React from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, TextField } from '@mui/material';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option.speciality_name} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const MultiSpecialiyField = ({ check, speciality, specialityAndUsersList, handleSpecialiy }) => {
  const CustomOptions = (props, option, { selected }) => {
    var newSelected = selected;
    speciality?.map((item) => {
      if (item?.id === option?.id) {
        newSelected = true;
      }
    });

    const handleCheckbox = (option, newSelected) => {
      if (newSelected) {
        var newArr = speciality?.filter((item) => item?.id !== option?.id);
        handleSpecialiy(newArr);
      } else {
        var newArr = [...speciality];
        newArr.push(option);
        handleSpecialiy(newArr);
      }
    };

    return (
      <li {...props} onClick={(e) => handleCheckbox(option, newSelected)}>
        <FormControlLabel label={option.speciality_name} control={<Checkbox size="sm" checked={newSelected} />} />
      </li>
    );
  };

  return (
    <>
      <Autocomplete
        multiple
        limitTags={1}
        size="small"
        sx={{
          '& .MuiAutocomplete-tag': {
            height: '100%',
            fontSize: '12px !important',
            '& .MuiChip-deleteIcon': {
              fontSize: '15px !important',
            },
          },
        }}
        options={specialityAndUsersList || []}
        disableCloseOnSelect
        value={speciality}
        getOptionDisabled={(value) => value?.status}
        onChange={(e, newValue) => handleSpecialiy(newValue)}
        renderTags={Tags}
        getOptionLabel={(option) => option?.speciality_name || ''}
        renderOption={CustomOptions}
        renderInput={(params) => (
          <TextField
            required={true}
            error={check}
            focused
            {...params}
            label="select Specialities"
            placeholder="multiple.."
          />
        )}
      />
    </>
  );
};

export default MultiSpecialiyField;

{
  /* <Controller
name="speciality_id"
control={control}
rules={rules}
defaultValue={defaultValue}
render={({ field, fieldState }) => {
  return (
    <Autocomplete
      multiple
      limitTags={1}
      size="small"
      sx={{
        '& .MuiAutocomplete-tag': {
          height: '100%',
          fontSize: '12px !important',
          '& .MuiChip-deleteIcon': {
            fontSize: '15px !important',
          },
        },
      }}
      options={specialityAndUsersList || []}
      disableCloseOnSelect
      value={speciality}
      onChange={(e, newValue) => handleSpecialiy(newValue)}
      renderTags={Tags}
      getOptionLabel={(option) => option?.speciality_name || ''}
      renderOption={CustomOptions}
      renderInput={InputField}
    />
  );
}}
/> */
}
