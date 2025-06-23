import React, { useEffect } from 'react';

import { FormGroup, Grid } from '@mui/material';
import { TwitterPicker } from 'react-color';

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { AddAppointmentSettings, UpdateAppointmentSettings } from '../config/ApptSettingApi';
import { t } from 'i18next';
import ApptGenSettingLogs from '../ApptGenSettingLogs';

const AddUpdateModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      color: '#000000',
      font_colour: '#000000',
      status: false,
      is_allow_colour: false,
      is_blink: false,
      is_consultation: false,
    },
  });

  useEffect(() => {
    if (updateData) {
      setValue('name', updateData.name);
      setValue('status', !updateData.status);
      setValue('color', updateData.colour);
      setValue('is_allow_colour', updateData.is_allow_colour || false);
      setValue('is_consultation', updateData.is_consultation || false);
      setValue('is_blink', updateData?.is_blink || false);
      setValue('font_colour', updateData.font_colour || '');
    }
  }, [updateData]);

  const handleAddUpdate = (data) => {
    const obj = {
      name: data?.name,
      colour: data?.color,
      status: !data?.status,
      font_colour: data?.font_colour,
      no_edit: false,
      is_cancelled: false,
      is_reschedule: false,
      module: '',
      section: 'Service Sub Type',
      is_allow_colour: data?.is_allow_colour || false,
      is_consultation: data?.is_consultation || false,
      is_blink: data?.is_blink || false,
      is_allow_edit_form: data?.is_allow_edit_form || false,
      is_consumed: '',
      view_list: '',
      show_signature: data?.show_signature || false,
      is_allow_colour_two: data?.is_allow_colour_two || false,
    };

    dispatch(!updateData ? AddAppointmentSettings(obj) : UpdateAppointmentSettings({ id: updateData?.id, body: obj }))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(false);
          setUpdateData(null);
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
      title={`${updateData ? 'Update' : 'Add'} Service Sub Type`}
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
            name="name"
            label={t('name')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField inputValue={watch('color')} name="color" label={t('color')} disabled />
          <TwitterPicker
            color={watch('color')}
            onChangeComplete={(color) => {
              setValue('color', color.hex);
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField inputValue={watch('font_colour')} name="font_colour" label={t('font_color')} disabled />
          <TwitterPicker
            color={watch('font_colour')}
            onChangeComplete={(color) => {
              setValue('font_colour', color?.hex);
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <FormGroup>
            <MuiCheckBox
              name="status"
              label={t('in_active?')}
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
              name="is_allow_colour"
              label={t('Allow Color?')}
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
              name="is_consultation"
              label={t('Is Consultation')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            variant="contained"
            type="submit"
            width="5.5rem"
            height="2.2rem"
            text={updateData ? t('update') : t('save')}
          />
        </Grid>
        <Grid item xs={12}>
          <ApptGenSettingLogs logsData={updateData?.log} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateModel;
