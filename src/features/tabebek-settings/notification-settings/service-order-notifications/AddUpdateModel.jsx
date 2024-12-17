import React, { useEffect } from 'react';
import { FormGroup, Grid } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';

import { t } from 'i18next';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { AddNotification, GetBranchUsers, UpdateNotification } from '../config/NotificationSettingsApi';
import { useSelector } from 'react-redux';
import NewMultiSelectDropDown from 'src/components/ui/MuiMultiSelect/NewMultiSelect';

const AddUpdateModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { branchUsers } = useSelector((state) => state.NotificationSettingsSlice);

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      type: '',
      linked_patient: false,
      linked_doctor: false,
      users: [],
    },
  });

  useEffect(() => {
    if (updateData) {
      setValue('linked_patient', updateData.linked_patient || '');
      setValue('linked_doctor', updateData.linked_doctor);
      setValue('users', updateData?.users || []);
      setValue('section', updateData?.section || '');
      setValue('type', updateData?.type || '');
    }
  }, [updateData]);

  const handleAddUpdate = (data) => {
    const obj = {
      linked_patient: data?.linked_patient,
      business_unit_id:
        (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id) || '',
      type: data?.type,
      linked_doctor: data?.linked_doctor,
      users: data?.users.map(({ id }) => id),
      section: 'Service Order',
    };

    dispatch(!updateData ? AddNotification(obj) : UpdateNotification({ id: updateData?.id, body: obj }))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOpen(false);
          setUpdateData(null);
          fetchList();
        }
      });
  };

  useEffect(() => {
    dispatch(GetBranchUsers((logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id) || ''));
  }, []);

  return (
    <MuiDialog
      open={open}
      close={() => {
        setOpen(false);
        setUpdateData(null);
      }}
      title={`${updateData ? 'Update' : 'Add'} Service Order Notification`}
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
          <MuiAutoComplete
            label={t('type')}
            name="type"
            placeholder=""
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={typeList}
            getOptionLabel={(option) => option}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <NewMultiSelectDropDown
            label={t('users')}
            hideAfter={3}
            options={branchUsers || []}
            selected={watch('users') || []}
            optionLabel={'name'}
            setSelected={(newValue) => setValue('users', newValue)}
          />
        </Grid>

        <Grid item xs={12} lg={6}>
          <FormGroup>
            <MuiCheckBox
              name="linked_patient"
              label={t('linked_patient')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="linked_doctor"
              label={t('linked_doctor')}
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
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateModel;

const typeList = ['Approve Service Order', 'Draft Service Order'];
