import React, { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useDispatch, useSelector } from 'react-redux';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { GetBussinessUnitDetails } from '../../../config/DimentionsApi';
import { Checkbox, Chip, Grid, IconButton } from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import AddIcon from '@mui/icons-material/Add';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

function DepartmentSelectTable({ formFields, setFormFields, parent, mode }) {
  const dispatch = useDispatch();
  const nextId = React.useRef(2);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { DepartmentBuList, SingleDepartment, DepartmentBusinessUnitsList } = useSelector(
    (state) => state.DimentionsSlice
  );
  const [buUnit, setBuUnit] = useState([]);
  const addField = () => {
    setFormFields([
      ...formFields,
      {
        id: nextId.current,
        business_unit_id: null,
        speciality: [],
        speciality_name: [],
        practitionerList: [],
        practitioner: [],
      },
    ]);
    nextId.current++;
  };

  useEffect(() => {
    if (mode === 'Add') {
      setBuUnit(logedinBusinessunitList);
    }
  }, []);

  const getOptionDisabled = (option) => {
    return (
      formFields.length > 0 &&
      formFields.some((formField) => Number(formField.business_unit_id?.id) === Number(option.id))
    );
  };

  useEffect(() => {
    if (DepartmentBusinessUnitsList.length > 0) {
      setBuUnit(DepartmentBusinessUnitsList);
    }
  }, [DepartmentBusinessUnitsList]);

  const removeField = (id) => {
    setFormFields(formFields.filter((field) => field.id !== id));
  };

  const handleInputChange = (id, field, value, index) => {
    if (field === 'business_unit_id') {
      setFormFields((fields) =>
        fields.map((f, i) =>
          i === index
            ? {
                ...f,
                [field]: value,
                speciality: (value?.speciality && value?.speciality) || [],
                selectedOption: true,
                speciality_name: [],
                practitionerList: [],
                practitioner: [],
              }
            : f
        )
      );

      if (!parent?.id) {
        dispatch(
          GetBussinessUnitDetails({
            id: value?.id,
          })
        )
          .unwrap()
          .then(({ data }) => {
            setFormFields((fields) =>
              fields.map((f, i) =>
                i === index
                  ? {
                      ...f,
                      speciality: data?.data,
                    }
                  : f
              )
            );
          });
      }
    } else if (field === 'speciality_name') {
      let newArr = [];
      newArr = value.flatMap((sp) => sp.practitioner);
      setFormFields((fields) =>
        fields.map((f, i) =>
          i === index
            ? {
                ...f,
                speciality_name: value,
                practitionerList: newArr,
                practitioner: [],
              }
            : f
        )
      );
    } else if (field === 'practitioner') {
      setFormFields((fields) => fields.map((f, i) => (i === index ? { ...f, [field]: value } : f)));
    }
  };

  return (
    <>
      {formFields &&
        formFields.length > 0 &&
        formFields.map((field, index) => {
          return (
            <>
              <Grid item xs={12} md={4}>
                <Autocomplete
                  name={`${field.business_unit_id}`}
                  fullWidth
                  size="small"
                  getOptionDisabled={getOptionDisabled}
                  options={buUnit}
                  getOptionLabel={(option) => option?.name || logedinBusinessunitList[0] || ''}
                  value={field.business_unit_id}
                  onChange={(_, newValue) => handleInputChange(field.id, 'business_unit_id', newValue, index)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Business Unit"
                      label="Business Unit"
                      focused
                      variant="outlined"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Autocomplete
                  multiple
                  size="small"
                  sx={deptSearchStyle}
                  name={`${field?.speciality_name}`}
                  options={formFields[index]?.speciality}
                  disableCloseOnSelect
                  getOptionLabel={(option) => option?.speciality_name}
                  value={field.speciality_name}
                  onChange={(_, newValue) => handleInputChange(field.id, 'speciality_name', newValue, index)}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue?.length > 0 &&
                    tagValue?.slice(0, 1)?.map((option, index) => {
                      return (
                        <>
                          <Chip {...getTagProps({ index })} label={option?.speciality_name} />
                          {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                        </>
                      );
                    })
                  }
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={selected} />
                      {option.speciality_name}
                    </li>
                  )}
                  renderInput={(params) => (
                    <TextField {...params} label="Speciality" placeholder="Speciality" focused variant="outlined" />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3.5}>
                <Autocomplete
                  multiple
                  size="small"
                  sx={deptSearchStyle}
                  name={`${field.practitioner}`}
                  options={formFields[index].practitionerList}
                  disableCloseOnSelect
                  getOptionLabel={(option) => {
                    console.log(option);
                    return option?.name;
                  }}
                  value={field.practitioner}
                  onChange={(_, newValue) => handleInputChange(field.id, 'practitioner', newValue, index)}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue?.slice(0, 1)?.map((option, index) => {
                      return (
                        <>
                          <Chip {...getTagProps({ index })} label={option.name} />
                          {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                        </>
                      );
                    })
                  }
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={selected} />
                      {option.name}
                    </li>
                  )}
                  renderInput={(params) => (
                    <TextField {...params} label="Practitioner" placeholder="Practitioner" focused variant="outlined" />
                  )}
                />
              </Grid>
              <Grid
                item
                xs={12}
                md={0.5}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconButton disabled={index === 0} onClick={() => removeField(field.id)}>
                  <DeleteOutlineIcon />
                </IconButton>
              </Grid>
            </>
          );
        })}

      {formFields?.length < buUnit?.length && (
        <Box sx={{ ml: '1rem', mt: '.25rem', mb: '-.5rem' }}>
          <Button startIcon={<AddIcon />} onClick={addField}>
            Add New
          </Button>
        </Box>
      )}
    </>
  );
}

export default DepartmentSelectTable;

export const deptSearchStyle = {
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
