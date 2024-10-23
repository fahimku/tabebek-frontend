import React, { useEffect, useState } from 'react';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import { t } from 'i18next';
import { AddCancelationSetting, UpdateCancelationSetting } from '../../config/GeneralSettingsApi';
import { FormGroup, Grid } from '@mui/material';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import NewMultiSelectDropDown from 'src/components/ui/MuiMultiSelect/NewMultiSelect';

const AddUpdateModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      section: 'Appointment',
      title: '',
      status: false,
      is_other: false,
      business_unit_ids: [],
    },
  });

  useEffect(() => {
    if (updateData) {
      console.log('updateData', updateData);
      setValue('title', updateData.title || '');
      setValue('status', updateData.status || '');
      setValue('is_other', updateData.is_other || '');
      setValue('business_unit_ids', updateData?.business_unit_information || []);
    }
  }, [updateData]);

  const handleAddUpdate = (data) => {
    const values = { ...data };
    values.business_unit_ids = data?.business_unit_ids.map(({ id }) => id).toString();

    dispatch(updateData ? UpdateCancelationSetting({ id: updateData?.id, ...values }) : AddCancelationSetting(values))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setUpdateData(null);
          setOpen(null);
          reset();
          fetchList();
        }
      });
  };

  return (
    <MuiDialog
      open={open}
      close={() => {
        setOpen(false);
        setUpdateData(null);
      }}
      title={`${updateData ? 'Update' : 'Add'} Appointment Cancelation Settings `}
      size="sm"
    >
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate(data))}
        p={1}
      >
        <Grid item xs={12}>
          <MuiTextField
            name="title"
            label={t('Title')}
            required={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <NewMultiSelectDropDown
            label={t('business_unit')}
            hideAfter={3}
            options={logedinBusinessunitList || []}
            selected={watch('business_unit_ids') || []}
            optionLabel={'name'}
            setSelected={(newValue) => setValue('business_unit_ids', newValue)}
          />
        </Grid>
        <Grid item xs={12}>
          <FormGroup>
            <MuiCheckBox
              name="status"
              label={t('status')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <Grid item xs={12}>
          <FormGroup>
            <MuiCheckBox
              name="is_other"
              label={t('other')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" type="submit" width="5.5rem" height="2.2rem" text={t('Save')} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateModel;
