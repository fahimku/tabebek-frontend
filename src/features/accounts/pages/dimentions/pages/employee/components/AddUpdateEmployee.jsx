import React, { useState } from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  AddEmployee,
  GetDepartmentDetailsOfEmployee,
  UpdateEmployee,
  ViewSingleForEditEmployee,
} from '../../../config/DimentionsApi';
import { useEffect } from 'react';
import { handleEmployee } from 'src/features/accounts/pages/dimentions/config/DimentionsSlice';
import { insuranceStyle } from 'src/services/shared/sharedStyle';

const AddUpdateEmployee = ({ open, close, mode, row }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { EmployeeDepartmentList } = useSelector((state) => state.DimentionsSlice);
  const { handleSubmit, control, reset, setValue } = useForm({
    employee_id: '',
    name: '',
    other_name: '',
    phone: '',
    national_id: '',
    hiring_date: '',
    business_unit_id: null,
    department_id: '',
    is_inactive: false,
  });

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (mode === 'Edit') {
      console.log({row});
      dispatch(ViewSingleForEditEmployee(row))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            console.log(data?.data);
            const empData = data?.data;
            if (empData.user_information) {
              setDisabled(true);
              setSelectedBranches(empData?.business_unit);
              setValue('employee_id', empData?.employee_id);
              setValue('name', empData?.name);
              setValue('other_name', empData?.other_name);
              setValue('phone', empData?.phone);
              setValue('national_id', empData?.national_id);
              setValue('hiring_date', empData?.hiring_date);
              setValue('is_inactive', empData?.is_inactive);
            } else {
              let depatment = empData.department_information;
              dispatch(
                GetDepartmentDetailsOfEmployee({
                  business_unit_id: empData?.business_unit?.map((e) => e.id),
                })
              )
                .unwrap()
                .then(({ data }) => {
                  console.log('..', data);
                  if (data.success) {
                    setValue('department_id', depatment);
                  }
                });
              setSelectedBranches(empData?.business_unit);
              setValue('employee_id', empData?.employee_id);
              setValue('name', empData?.name);
              setValue('other_name', empData?.other_name);
              setValue('phone', empData?.phone);
              setValue('national_id', empData?.national_id);
              setValue('hiring_date', empData?.hiring_date);
              setValue('is_inactive', empData?.is_inactive);
            }
          }
        });
    }
  }, []);

  const handleEmployee = (data) => {
    let obj = {
      employee_id: data?.employee_id,
      name: data?.name,
      other_name: data?.other_name,
      phone: data?.phone,
      national_id: data?.national_id,
      hiring_date: data?.hiring_date,
      business_unit_id: selectedBranches.map((e) => e.id).toString(),
      department_id: data?.department_id?.id,
      is_inactive: data?.is_inactive,
    };
    let body = {
      id: row?.id,
      obj: obj,
    };
    if (row?.id) {
      dispatch(UpdateEmployee(body))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(
              handleEmployee({
                check: 'update',
                item: body,
              })
            );
            close();
            reset();
          }
        });
    } else {
      dispatch(AddEmployee(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            // dispatch(
            //   GetAllEmployee({
            //     start_point: page1,
            //     limit: rowsPerPage1,
            //   })
            // );
            close();
            reset();
          }
        });
    }
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={mode === 'Edit' ? t('Update Employee') : t('Add Employee')} size="md">
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleEmployee(data))}
        >
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="employee_id"
              label={t('Employee ID')}
              isRequired={true}
              control={control}
              disabled={disabled}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="name"
              label={t('Name English')}
              isRequired={true}
              control={control}
              disabled={disabled}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="other_name"
              label={t('Other Name')}
              isRequired={true}
              control={control}
              disabled={disabled}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="phone"
              label={t('Mobile Number')}
              isRequired={true}
              control={control}
              disabled={disabled}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="national_id"
              label={t('National ID')}
              isRequired={true}
              control={control}
              disabled={disabled}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiDatePicker
              name="hiring_date"
              label={t('Hiring Date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              disabled={disabled}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              multiple
              disabled={disabled}
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={logedinBusinessunitList}
              disableCloseOnSelect={true}
              value={selectedBranches}
              onChange={(_, newValue) => {
                setSelectedBranches(newValue);
                dispatch(
                  GetDepartmentDetailsOfEmployee({
                    business_unit_id: newValue?.map((e) => e.id),
                  })
                );
              }}
              getOptionLabel={(option) => option?.name || ''}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Business Unit')} placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              sx={insuranceStyle}
              name="department_id"
              label={t('Department')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disableClearable={true}
              list={EmployeeDepartmentList}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiCheckBox
              disabled={disabled}
              name="is_inactive"
              label="Is in-active Employee?"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              type="submit"
              variant="contained"
              width="5.5rem"
              height="2.2rem"
              text={mode === 'Edit' ? 'Update' : 'Add'}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateEmployee;
