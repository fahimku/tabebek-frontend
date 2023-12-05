import * as React from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import { useState } from 'react';
import {
  AddCostCenter,
  GetAddChildDetails,
  GetAllCostCenterForSearch,
  GetAllCostCenterTree,
  UpdateCostCenter,
} from 'src/features/accounts/config/AccountsApi';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import { useRef } from 'react';

const AddUpdateCostCenter = ({ open, close, item, mode }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { costCenterList, singleCostCenter, businessUnitsList } = useSelector((state) => state.AccountsSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      parent_cost_center_id: '',
      cost_center_number: '',
      cost_center_name: '',
      cost_center_other_name: '',
      is_parent: false,
      enable_status: false,
    },
  });

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [bussinessUnits, setBussinessUnits] = useState([]);

  useEffect(() => {
    if (watch('parent_cost_center_id')?.id === 0) {
      setBussinessUnits(logedinBusinessunitList);
    }
  }, [watch('parent_cost_center_id')]);

  useEffect(() => {
    if (item?.id && mode === 'Edit' && singleCostCenter?.id) {
      if (fetchRef.current) return;
      fetchRef.current = true;
      var parentObj = {
        id: 0,
        cost_center_number: '',
        cost_center_name: '-Parent-',
        cost_center_other_name: '',
        business_units: [],
      };
      setValue('cost_center_number', singleCostCenter?.cost_center_number);
      setValue('cost_center_name', singleCostCenter?.cost_center_name);
      setValue('cost_center_other_name', singleCostCenter?.cost_center_other_name);
      setValue('enable_status', singleCostCenter?.enable_status);
      setValue('is_parent', singleCostCenter?.is_parent);
      setValue('parent_cost_center_id', singleCostCenter?.parent_cost_center_information || parentObj);

      if (singleCostCenter?.business_units) {
        setBussinessUnits(singleCostCenter?.business_units);
        setSelectedBranches(singleCostCenter?.business_units.filter((e) => e.checkbox_status));
      }
    }

    if (mode === 'Child') {
      var index = costCenterList?.findIndex((e) => e.id === item?.id);
      console.log(costCenterList[index], index);
      setValue('parent_cost_center_id', costCenterList[index]);

      setBussinessUnits(businessUnitsList);
      setSelectedBranches(businessUnitsList?.filter((e) => e.checkbox_status));
    }
  }, []);

  const handleParantChange = (newValue) => {
    setSelectedBranches([]);
    if (newValue) {
      setBussinessUnits(newValue.business_units);
    } else {
      setBussinessUnits(logedinBusinessunitList);
    }
  };

  const handleAddUpdateCategory = async (data) => {
    let bussinesUnits = selectedBranches?.map((e) => e.id);

    var parentId = data?.parent_cost_center_id?.id === 0 ? '' : data?.parent_cost_center_id?.id;
    const body = {
      id: item?.id || '',
      obj: {
        cost_center_number: data?.cost_center_number,
        cost_center_name: data?.cost_center_name,
        cost_center_other_name: data?.cost_center_other_name,
        parent_cost_center_id: parentId || '',
        enable_status: data?.enable_status,
        is_parent: data?.is_parent,
        business_units: bussinesUnits,
      },
    };

    if (item?.id && mode === 'Edit') {
      dispatch(UpdateCostCenter(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    } else {
      dispatch(AddCostCenter(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    }
    // else if (mode === 'Child') {
    //   dispatch(AddCostCenter(body?.obj))
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data?.success) {
    //         handleReset();
    //       }
    //     });
    // }
  };

  const handleReset = () => {
    dispatch(GetAllCostCenterTree());
    close();
    reset();
  };

  return (
    <>
      <MuiDialog
        open={open}
        close={close}
        size="md"
        title={mode === 'Edit' ? t('Update Cost Center') : t('Add Cost Center')}
      >
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdateCategory(data))}
        >
          {mode && (
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="parent_cost_center_id"
                label={t('Parent Cost Center')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={costCenterList}
                getOptionLabel={(option) => option?.cost_center_name || ''}
                changehandler={(newValue) => handleParantChange(newValue)}
                onOpen={() => dispatch(GetAllCostCenterForSearch())}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          )}
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="cost_center_name"
              label={t('English Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="cost_center_other_name"
              label={t('Arabic Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiTextField
              name="cost_center_number"
              label={t('Cost Center Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={bussinessUnits}
              disableCloseOnSelect={true}
              getOptionDisabled={(option) => option?.assign_status}
              value={selectedBranches}
              onChange={(event, newValue) => {
                if (event.key === 'Backspace' && newValue.length < selectedBranches.length) {
                  event.preventDefault();
                  return;
                }

                setSelectedBranches(newValue);
              }}
              getOptionLabel={(option) => option?.name || bussinessUnits[0]?.name}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 1)?.map((option, index) => (
                  <>
                    <Chip
                      sx={{
                        '.MuiChip-deleteIcon': {
                          display: option?.assign_status ? 'none' : 'block',
                        },
                      }}
                      {...getTagProps({ index })}
                      label={option.name}
                    />
                    {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                  </>
                ))
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => <TextField focused {...params} label={t('Branch')} />}
            />
          </Grid>
          <Grid item xs={12} md={6} display="flex">
            <MuiCheckBox
              name="is_parent"
              label="Is Parent ?"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="enable_status"
              label="Is Disabled ?"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} display="flex" justifyContent="flex-end">
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              type="submit"
              variant="contained"
              width="5.5rem"
              height="2.2rem"
              text={mode === 'Edit' ? t('Update') : t('Add')}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateCostCenter;

{
  /* <Autocomplete
multiple
control={control}
isRequired={true}
sx={insuranceStyle}
limitTags={1}
size="small"
options={bussinessUnits}
getOptionDisabled={(option) => option?.assign_status}
disableCloseOnSelect={true}
value={selectedBranches}
onChange={(_, newValue) => setSelectedBranches(newValue)}
getOptionLabel={(option) => option?.name || bussinessUnits[0]?.name}
renderTags={(tagValue, getTagProps) => {
  // console.log({ getTagProps, tagValue });
  return tagValue?.slice(0, 2)?.map((option, index) => (
    <Chip
      sx={{
        '.MuiChip-deleteIcon': {
          display: option?.assign_status ? 'none' : 'block',
        },
        '.css-1h63bfu-MuiInputBase-root-MuiOutlinedInput-root': {
          display: option?.assign_status ? 'none' : 'block',
        },
      }}
      {...getTagProps({ index })}
      label={option.name}
    />
  ));
}}
renderOption={(props, option, { selected }) => (
  <li {...props}>
    <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
  </li>
)}
renderInput={(params) => (
  <TextField
    focused
    {...params}
    sx={{
      '.css-1vtmedb-MuiButtonBase-root-MuiIconButton-root-MuiAutocomplete-clearIndicator': {
        display: mode === 'Edit' ? 'none' : 'block',
      },
    }}
    label={t('Branch')}
  />
)}
/> */
}
