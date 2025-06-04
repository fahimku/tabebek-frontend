import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import {
  TemplateNoteSettingUpdate,
  TemplatePermissionUsers,
  ViewSingleTreatmentNote,
} from '../config/TreatmentNotesTemplatesApi';
import { useSelector } from 'react-redux';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Autocomplete,
  TextField,
  Checkbox,
} from '@mui/material';

const TemplateSettings = ({ data }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const isFirstRender = useRef(true);
  const isFirstRender1 = useRef(true);

  const { treatmentNoteObj } = useSelector((s) => s.TreatmentNotesTemplatesSlice);

  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [usersList, setUsersList] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const [signLoading, setSignLoading] = useState(false);
  const [openSignModal, setOpenSignModal] = useState(false);
  const [usersSignList, setUsersSignList] = useState([]);
  const [selectedSignUsers, setSelectedSignUsers] = useState([]);

  // const [bulkFormSaved, setBulkFormSaved] = useState(false);

  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      include_patient_address: treatmentNoteObj?.include_patient_address || false,
      include_patient_occupation: treatmentNoteObj?.include_patient_occupation || false,
      include_patient_medicare: treatmentNoteObj?.include_patient_medicare || false,
      include_patient_dob: treatmentNoteObj?.include_patient_dob || false,
      include_patient_reference_number: treatmentNoteObj?.include_patient_reference_number || false,
      show_specialist_profession: treatmentNoteObj?.show_specialist_profession || false,
      attach_service: treatmentNoteObj?.attach_service || false,
      attach_diagnosis: treatmentNoteObj?.attach_diagnosis || false,
      show_attached_appt: treatmentNoteObj?.show_attached_appt || false,
      attach_body_charts: treatmentNoteObj?.attach_body_charts || false,
      print_added_notes: treatmentNoteObj?.print_added_notes || false,
      print_doctor_first_and_last_name: treatmentNoteObj?.print_doctor_first_and_last_name || false,
      default_appointment_form: treatmentNoteObj?.default_appointment_form || false,
      default_bulk_appointment_form: treatmentNoteObj?.default_bulk_appointment_form || false,
      business_unit_stamp_print: treatmentNoteObj?.business_unit_stamp_print || false,
      user_stamp_print: treatmentNoteObj?.user_stamp_print || false,
      user_signature_print: treatmentNoteObj?.user_signature_print || false,
      bg_colour: treatmentNoteObj?.bg_colour || false,
      box_border_color: treatmentNoteObj?.box_border_color || false,
      user_ids: treatmentNoteObj?.user_ids?.map((u) => u.id) || [],
      signature_user_ids: treatmentNoteObj?.signature_user_ids?.map((u) => u.id) || [],
      required_patient_file: treatmentNoteObj?.required_patient_file || false
    },
  });
  const defaultUserIDWatch = watch('user_stamp_print');
  const defaultUserSignIDWatch = watch('user_signature_print');

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (defaultUserIDWatch) {
      setOpenModal(true);
      dispatch(TemplatePermissionUsers(id))
        .unwrap()
        .then((res) => {
          setUsersList(res?.data?.data || []);
        });
    }
  }, [defaultUserIDWatch]);

  useEffect(() => {
    if (isFirstRender1.current) {
      isFirstRender1.current = false;
      return;
    }

    if (defaultUserSignIDWatch) {
      setOpenSignModal(true);
      dispatch(TemplatePermissionUsers(id))
        .unwrap()
        .then((res) => {
          setUsersSignList(res?.data?.data || []);
        });
    }
  }, [defaultUserSignIDWatch]);

  useEffect(() => {
    if (treatmentNoteObj?.user_ids?.length && usersList.length) {
      const treatmentUserIds = treatmentNoteObj.user_ids.map((u) => u.id);
      const matched = usersList.filter((u) => treatmentUserIds.includes(u.id));
      setSelectedUsers(matched);
    }
  }, [usersList, treatmentNoteObj?.user_ids]);

  useEffect(() => {
    if (treatmentNoteObj?.signature_user_ids?.length && usersSignList.length) {
      const treatmentUserIds = treatmentNoteObj.signature_user_ids.map((u) => u.id);
      const matched = usersSignList.filter((u) => treatmentUserIds.includes(u.id));
      setSelectedSignUsers(matched);
    }
  }, [usersSignList, treatmentNoteObj?.signature_user_ids]);

  const handleSaveData = (data) => {
    console.log(data, 'data');
    const updatedData = {
      ...data,
      user_ids: data?.user_ids?.length ? data?.user_ids?.join(',') : [],
      signature_user_ids: data?.signature_user_ids?.length ? data?.signature_user_ids?.join(',') : [],
    };

    dispatch(TemplateNoteSettingUpdate({ id, ...updatedData }))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(ViewSingleTreatmentNote(id))
            .unwrap()
            .then(({ data }) => {
              // if (data.success) {
              //   setLogs(data?.data.log
              //   );
              // }
            });
        }
      });
  };

  const handleClose = (save) => {
    if (save) {
      setValue(
        'user_ids',
        selectedUsers.map((user) => user.id)
      );
      setValue('user_stamp_print', true);
    } else {
      const currentUserIds = selectedUsers.map((user) => user.id);
      if (currentUserIds.length === 0) {
        setValue('user_stamp_print', false);
        setValue('user_ids', []);
      }
    }
    setOpenModal(false);
  };

  const handleSignClose = (save) => {
    if (save) {
      setValue(
        'signature_user_ids',
        selectedSignUsers.map((user) => user.id)
      );
      setValue('user_signature_print', true);
    } else {
      const currentUserIds = selectedSignUsers.map((user) => user.id);
      if (currentUserIds.length === 0) {
        setValue('user_signature_print', false);
        setValue('signature_user_ids', []);
      }
    }
    setOpenSignModal(false);
  };

  const enhancedUsersList = [{ id: 'all', name: 'Select All' }, ...usersList];
  const enhancedSignUsersList = [{ id: 'all', name: 'Select All' }, ...usersSignList];

  const handleUserChange = (event, value) => {
    if (value.some((v) => v.id === 'all')) {
      // If "Select All" is selected, select all (excluding "Select All" from the selection)
      if (selectedUsers.length !== usersList.length) {
        setSelectedUsers(usersList);
      } else {
        setSelectedUsers([]);
      }
    } else {
      setSelectedUsers(value);
    }
  };

  const handleSignUserChange = (event, value) => {
    if (value.some((v) => v.id === 'all')) {
      // If "Select All" is selected, select all (excluding "Select All" from the selection)
      if (selectedSignUsers.length !== usersSignList.length) {
        setSelectedSignUsers(usersList);
      } else {
        setSelectedSignUsers([]);
      }
    } else {
      setSelectedSignUsers(value);
    }
  };

  return (
    <>
      <Grid container component="form" noValidate onSubmit={handleSubmit(handleSaveData)}>
        <Grid item xs={12}>
          <HeadTitle>{t('Printing settings')}</HeadTitle>
        </Grid>

        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_dob"
            label={t('patients_date_of_birth')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="include_patient_medicare"
            label={t('patients_medicare_number')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="show_specialist_profession"
            label={t('show_specialist_profession')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="print_added_notes"
            label={t('print_added_notes')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="print_doctor_first_and_last_name"
            label={t('print_doctor_first_and_last_name')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="business_unit_stamp_print"
            label={t('business_unit_stamp_print')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="user_stamp_print"
            label={t('user_stamp_print')}
            control={control}
            rules={{
              required: false,
            }}
          />
          {watch('user_stamp_print') && (
            <Button
              size="small"
              variant="outlined"
              disabled={loading}
              loading={loading}
              sx={{ ml: 2 }}
              onClick={() => {
                setLoading(true);

                dispatch(TemplatePermissionUsers(id))
                  .unwrap()
                  .then((res) => {
                    setLoading(false);
                    const fetchedUsers = res?.data?.data || [];
                    setUsersList(fetchedUsers);

                    const selected = (watch('user_ids') || [])
                      .map((id) => fetchedUsers.find((user) => user.id === id))
                      .filter(Boolean);
                    setOpenModal(true);
                    setSelectedUsers(selected);
                  });
              }}
            >
              {t('View Users')}
            </Button>
          )}
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="user_signature_print"
            label={t('user_signature_print')}
            control={control}
            rules={{
              required: false,
            }}
          />
          {watch('user_signature_print') && (
            <Button
              size="small"
              variant="outlined"
              disabled={signLoading}
              loading={signLoading}
              sx={{ ml: 2 }}
              onClick={() => {
                setSignLoading(true);

                dispatch(TemplatePermissionUsers(id))
                  .unwrap()
                  .then((res) => {
                    setSignLoading(false);
                    const fetchedUsers = res?.data?.data || [];
                    setUsersSignList(fetchedUsers);

                    const selected = (watch('signature_user_ids') || [])
                      .map((id) => fetchedUsers.find((user) => user.id === id))
                      .filter(Boolean);
                    setOpenSignModal(true);
                    setSelectedSignUsers(selected);
                  });
              }}
            >
              {t('View Signature User')}
            </Button>
          )}
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="bg_colour"
            label={t('bg_colour')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="box_border_color"
            label={t('box_border_color')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        {/* form_settings */}
        <Grid item xs={12}>
          <HeadTitle>{t('form_settings')}</HeadTitle>
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="attach_body_charts"
            label={t('add_body_charts')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="attach_service"
            label={t('attach_service')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="attach_diagnosis"
            label={t('attach_diagnosis')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="default_appointment_form"
            label={t('Default appointment form')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="default_bulk_appointment_form"
            label={t('default_bulk_appointment_form')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="show_attached_appt"
            label={t('Show attached appointment')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="show_attached_appt1"
            label={t('Required for patient file creation')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <MuiSubmitBtn variant="contained" text={t('save')} />
        </Grid>
      </Grid>
      <Dialog
        open={openModal}
        // onClose={() => handleClose(false)}
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleClose(false);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle style={{ marginBottom: '4px' }}>{t('Select Users')}</DialogTitle>
        <DialogContent>
          <Autocomplete
            multiple
            size="small"
            sx={userStyle}
            options={enhancedUsersList}
            getOptionLabel={(option) => option?.name || ''}
            onChange={handleUserChange}
            value={selectedUsers}
            disableCloseOnSelect
            getOptionDisabled={(option) => option.id === 'all' && usersList.length === 0}
            renderOption={(props, option, { selected }) => (
              <li {...props} style={{ alignItems: 'center', display: 'flex' }}>
                <Checkbox
                  style={{ marginRight: 8 }}
                  checked={
                    option.id === 'all' ? selectedUsers.length === usersList.length && usersList.length > 0 : selected
                  }
                />
                <span style={{ fontWeight: option.id === 'all' ? 600 : 400 }}>{option.name}</span>
              </li>
            )}
            renderInput={(params) => <TextField {...params} placeholder="Choose" />}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleClose(false)}>{t('Cancel')}</Button>
          <Button variant="contained" onClick={() => handleClose(true)}>
            {t('Save')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openSignModal}
        // onClose={() => handleClose(false)}
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleSignClose(false);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle style={{ marginBottom: '4px' }}>{t('Select Users')}</DialogTitle>
        <DialogContent>
          <Autocomplete
            multiple
            size="small"
            sx={userStyle}
            options={enhancedSignUsersList}
            getOptionLabel={(option) => option?.name || ''}
            onChange={handleSignUserChange}
            value={selectedSignUsers}
            disableCloseOnSelect
            getOptionDisabled={(option) => option.id === 'all' && usersSignList.length === 0}
            renderOption={(props, option, { selected }) => (
              <li {...props} style={{ alignItems: 'center', display: 'flex' }}>
                <Checkbox
                  style={{ marginRight: 8 }}
                  checked={
                    option.id === 'all'
                      ? selectedSignUsers.length === usersSignList.length && usersSignList.length > 0
                      : selected
                  }
                />
                <span style={{ fontWeight: option.id === 'all' ? 600 : 400 }}>{option.name}</span>
              </li>
            )}
            renderInput={(params) => <TextField {...params} placeholder="Choose" />}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleSignClose(false)}>{t('Cancel')}</Button>
          <Button variant="contained" onClick={() => handleSignClose(true)}>
            {t('Save')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TemplateSettings;

const userStyle = {
  '&  .MuiAutocomplete-input': {
    // height: '1rem',
  },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '14px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
