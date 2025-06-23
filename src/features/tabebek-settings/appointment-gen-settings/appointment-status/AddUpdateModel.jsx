import React, { useEffect } from 'react';
import { Box, FormGroup, Grid, IconButton, Tooltip } from '@mui/material';
import { TwitterPicker } from 'react-color';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { AddAppointmentSettings, UpdateAppointmentSettings } from '../config/ApptSettingApi';
import { t } from 'i18next';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import ApptGenSettingLogs from '../ApptGenSettingLogs';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const AddUpdateModel = ({ open, setOpen, setUpdateData, updateData, fetchList }) => {
  const dispatch = useDispatch();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      color: '#000000',
      font_colour: '#000000',
      status: false,
      no_edit: false,
      is_cancelled: false,
      is_reschedule: false,
      module: [],
      is_allow_colour: true,
      is_blink: false,
      is_allow_edit_form: false,
      is_consumed: false,
      view_list: [],
      show_signature: true,
      is_allow_colour_two: false,
      is_consultation: false,
    },
  });

  useEffect(() => {
    if (updateData) {
      setValue('name', updateData.name || '');
      setValue('status', !updateData.status || '');
      setValue('is_cancelled', updateData.is_cancelled);
      setValue('is_reschedule', updateData.is_reschedule);
      setValue('no_edit', updateData.no_edit);
      setValue('is_allow_colour', updateData?.is_allow_colour || false);
      setValue('is_blink', updateData?.is_blink || false);
      setValue('is_allow_edit_form', updateData?.is_allow_edit_form || false);
      setValue('is_consumed', updateData?.is_consumed || false);
      setValue('module', updateData?.module && updateData?.module.length > 0 ? updateData.module.split(',') : []);
      setValue('color', updateData.colour || '');
      setValue('font_colour', updateData.font_colour || '');
      setValue('view_list', updateData.view_list ? updateData.view_list?.split(',') : []);
      setValue('show_signature', updateData?.show_signature || false);
      setValue('is_allow_colour_two', updateData?.is_allow_colour_two || false);
      setValue('is_consultation', updateData?.is_consultation || false);
    }
  }, [updateData]);

  const handleAddUpdate = (data) => {
    const obj = {
      name: data?.name,
      colour: data?.color,
      font_colour: data?.font_colour,
      status: !data?.status,
      no_edit: data?.no_edit,
      is_cancelled: data?.is_cancelled,
      is_reschedule: data?.is_reschedule,
      module: data?.module.toString(),
      section: 'Appointment Status',
      is_allow_colour: data?.is_allow_colour || false,
      is_blink: data?.is_blink || false,
      is_allow_edit_form: data?.is_allow_edit_form || false,
      is_consumed: data?.is_consumed || false,
      view_list: data?.view_list?.toString() || '',
      show_signature: data?.show_signature || false,
      is_allow_colour_two: data?.is_allow_colour_two || false,
      is_consultation: data?.is_consultation || false,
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

  const handleCanceld = (newValue) => {
    if (newValue?.target?.checked) {
      setValue('is_cancelled', true);
      setValue('no_edit', true);
      setValue('is_reschedule', false);
    } else {
      setValue('is_cancelled', newValue?.target?.checked);
    }
  };

  const handleReschedule = (newValue) => {
    if (newValue?.target?.checked) {
      setValue('is_reschedule', true);
      setValue('no_edit', true);
      setValue('is_cancelled', false);
    } else {
      setValue('is_reschedule', newValue?.target?.checked);
    }
  };

  return (
    <MuiDialog
      open={open}
      close={() => {
        setOpen(false);
        setUpdateData(null);
      }}
      title={`${updateData ? 'Update' : 'Add'} Appointment Status`}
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
        <Grid item xs={12}>
          <MultiSelectDropDown
            label={t('module_name')}
            options={statusModuleList}
            selected={watch('module')}
            setSelected={(newValue) => setValue('module', newValue)}
          />
        </Grid>
        <Grid item xs={12}>
          <MultiSelectDropDown
            label={t('View Section')}
            options={statusViewList}
            selected={watch('view_list')}
            setSelected={(newValue) => setValue('view_list', newValue)}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiTextField inputValue={watch('color')} name="color" label={t('color')} disabled />
          <TwitterPicker
            color={watch('color')}
            onChangeComplete={(color) => {
              setValue('color', color?.hex);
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
        <Grid container spacing={0} marginTop ml={1}>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="status"
              label={t('in_active')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="no_edit"
              label={t('no_edit')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_cancelled"
              label={t('is_cancelled')}
              disabled={watch('is_reschedule')}
              control={control}
              changehandler={(newValue) => handleCanceld(newValue)}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_reschedule"
              label={t('is_reschedule')}
              disabled={watch('is_cancelled')}
              changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_allow_colour"
              label={t('Allow color')}
              // changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_blink"
              label={t('Allow Blink')}
              // changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_allow_edit_form"
              label={t('Allow Edit Form')}
              // changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="is_consumed"
              label={t('Bulk Appt. Consumed')}
              // changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MuiCheckBox
              name="show_signature"
              label={t('Show Signature')}
              // changehandler={(newValue) => handleReschedule(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Box display="flex" alignItems="center" gap={1}>
              <MuiCheckBox
                name="is_allow_colour_two"
                label={t('Allow Color II')}
                // changehandler={(newValue) => handleReschedule(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <Tooltip
                title="If ‘Allow Color II’ is enabled, the appointment will display the color of the Appointment Status — even if the Service Type’s color is also enabled."
                placement="right"
                arrow
              >
                <IconButton size="small" sx={{ p: 0.5 }}>
                  <InfoOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Grid>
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

const statusModuleList = [
  'Create Appointment',
  'Update Appointment',
  'Appointment Calendar Filter',
  'Appointment Listing',
  'Class Appointment',
  'Bulk Appointment',
  'Clinical',
  'Appointment Listing in Patient',
  'All Appointments Report',
  'Appointment Analytics',
  'Appointment Daily Report',
];

const statusViewList = [
  'Calendar Day View',
  'Calendar Week View',
  'Calendar List View',
  'Appointment List',
  'Clinical List',
  'Patient Appointment',
  'Medical Record',
];

{
  /* <Autocomplete
multiple
sx={dropDownStyle}
limitTags={1}
size="small"
disableCloseOnSelect
options={statusModuleList}
value={watch('module') || []}
onChange={(_, newValue) => setValue('module', newValue)}
isOptionEqualToValue={(option, value) => option === value}
getOptionLabel={(option) => option || ''}
renderTags={(tagValue, getTagProps) =>
  tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option} />)
}
renderOption={(props, option, { selected }) => (
  <li {...props}>
    <FormControlLabel label={option} control={<Checkbox size="sm" checked={selected} />} />
  </li>
)}
renderInput={(params) => (
  <TextField focused {...params} label={t('Module')} placeholder="Select multiple..." />
)}
/> */
}
