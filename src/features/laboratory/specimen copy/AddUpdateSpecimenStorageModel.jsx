import React, { useEffect } from 'react';

import { Grid } from '@mui/material';

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import {
  AddAppointmentSettings,
  UpdateAppointmentSettings,
} from 'src/features/tabebek-settings/appointment-settings/config/ApptSettingApi';
import { t } from 'i18next';

const AddUpdateSpecimenStorageModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
    },
  });

  useEffect(() => {
    if (updateData) {
      setValue('name', updateData.name);
    }
  }, [updateData]);

  const handleAddUpdate = (data) => {
    const obj = {
      name: data?.name,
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
      title={`${updateData ? t('update') : t('add')} ${t('specimen_storage')}`}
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
            label={t('Name')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            variant="contained"
            type="submit"
            width="5.5rem"
            height="2.2rem"
            text={updateData ? t('update') : t('Save')}
          />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateSpecimenStorageModel;
