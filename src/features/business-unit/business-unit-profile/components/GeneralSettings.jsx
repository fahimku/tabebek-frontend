import React, { useEffect } from 'react';
import { Box, Grid, MenuItem, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { GetBUGenSettingsObjs, GetGeneralSettings, UpdateGeneralSettings } from '../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';
import { t } from 'i18next';
import MuiSelect from '../../../../components/form/MuiSelect';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';
import MuiSwitch from 'src/components/form/MuiSwitch';
import { UlDot } from 'src/services/shared/sharedStyle';
import BadgeCom from 'src/components/shared/BadgeCom';
const GeneralSettings = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      past_time_appointments: '',
      date_format: '',
      tax_id_length: '',
      registration_number_length: '',
      mobile_number_length: '',
      auto_logout_time: '',
      registration_consent_from: '',
      dispaly_in_online_booking: '',
      dispaly_address_in_online_bookings: '',
      send_appointment_reminders: '',
      allow_auto_bulk: false,
      allow_bulk_wihtout_invoice: false,
      allow_bulk_without_payment: false,
      so_by_multiple: false,
      so_by_group: false,
      allow_telehealth_appointment: false,
      show_only_added_clinical_notes: false,
      edit_finilize_clinical_notes: false,
      allow_future_appt_attendance: false,
      bulk_print_primary_doctor: false,
      duplicate_approval_number: false,
      duplicate_payment_reference_number: false,
      bulk_primary_doctor: false,
      create_invoice_from_appointment: false,
      bulk_approval_date: false,
      auto_consume_existing_pkg: false,
      default_consume_pkg_on_appt: false,
      auto_invoices_on_approvals: false,
      create_invoice_from_service_order: false,
      activity_log: '',
    },
  });
  const { BUGenSettingsObjsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { business_unit_general_settings } = roleHasPermissionList;
  const { autoLogout, dateFormat, pastAppointment } = BUGenSettingsObjsList;

  const booleanFields = [
    'dispaly_in_online_booking',
    'dispaly_address_in_online_bookings',
    'send_appointment_reminders',
    'allow_auto_bulk',
    'so_by_multiple',
    'so_by_group',
    'allow_telehealth_appointment',
    'show_only_added_clinical_notes',
    'edit_finilize_clinical_notes',
    'allow_future_appt_attendance',
    'bulk_print_primary_doctor',
    'duplicate_approval_number',
    'duplicate_payment_reference_number',
    'bulk_primary_doctor',
    'create_invoice_from_appointment',
    'bulk_approval_date',
    'auto_consume_existing_pkg',
    'default_consume_pkg_on_appt',
    'auto_invoices_on_approvals',
    'create_invoice_from_service_order',
  ];

  const handleCheckAll = (e) => {
    const isChecked = e.target.checked;
    booleanFields.forEach((field) => {
      setValue(field, isChecked);
    });
  };

  const watchedBooleanFields = watch(booleanFields);
  useEffect(() => {
    const allChecked = watchedBooleanFields.every((value) => value === true);
    setValue('check_all', allChecked);
  }, [watchedBooleanFields, setValue]);
  useEffect(() => {
    if (BUGenSettingsObjsList?.length === 0) {
      dispatch(GetBUGenSettingsObjs());
    }
    if (id || singleBusinessUnitData?.id) {
      dispatch(GetGeneralSettings(id || singleBusinessUnitData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('date_format', Number(data?.date_format) || '');
          setValue('tax_id_length', data?.tax_id_length);
          setValue('registration_number_length', data?.registration_number_length);
          setValue('mobile_number_length', data?.mobile_number_length);
          setValue('auto_logout_time', data?.auto_logout_time || '');
          setValue('past_time_appointments', data?.past_time_appointments || '');
          setValue('registration_consent_from', data?.registration_consent_from);
          setValue('dispaly_in_online_booking', data?.dispaly_in_online_booking);
          setValue('dispaly_address_in_online_bookings', data?.dispaly_address_in_online_bookings);
          setValue('send_appointment_reminders', data?.send_appointment_reminders);
          setValue('allow_auto_bulk', data?.allow_auto_bulk);
          setValue('allow_future_appt_attendance', data?.allow_future_appt_attendance);
          setValue('bulk_print_primary_doctor', data?.bulk_print_primary_doctor);
          setValue('duplicate_approval_number', data?.duplicate_approval_number);
          setValue('duplicate_payment_reference_number', data?.duplicate_payment_reference_number);
          setValue('bulk_primary_doctor', data?.bulk_primary_doctor);
          setValue('create_invoice_from_appointment', data?.create_invoice_from_appointment);
          setValue('bulk_approval_date', data?.bulk_approval_date);
          setValue('auto_consume_existing_pkg', data?.auto_consume_existing_pkg);
          setValue('default_consume_pkg_on_appt', data?.default_consume_pkg_on_appt);
          setValue('auto_invoices_on_approvals', data?.auto_invoices_on_approvals);
          setValue('create_invoice_from_service_order', data?.create_invoice_from_service_order);
          setValue('allow_bulk_wihtout_invoice', data?.allow_bulk_wihtout_invoice);
          setValue('allow_bulk_without_payment', data?.allow_bulk_without_payment);
          setValue('so_by_multiple', data?.so_by_multiple);
          setValue('so_by_group', data?.so_by_group);
          setValue('allow_telehealth_appointment', data?.allow_telehealth_appointment);
          setValue('show_only_added_clinical_notes', data?.show_only_added_clinical_notes);
          setValue('edit_finilize_clinical_notes', data?.edit_finilize_clinical_notes);
        });
    }
  }, []);

  const handleGeneralSettings = (data) => {
    dispatch(
      UpdateGeneralSettings({
        id: id || singleBusinessUnitData?.id,
        settingObj: data,
      })
    );
  };
  const handleAutoBulk = (e) => {
    setValue('allow_auto_bulk', e?.target?.checked);
    if (e?.target?.checked) {
      setValue('allow_bulk_wihtout_invoice', false);
      setValue('allow_bulk_without_payment', false);
    }
  };

  return (
    <>
      <PermissionsGate access={business_unit_general_settings?.edit || business_unit_general_settings?.add}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          marginTop
          onSubmit={handleSubmit(handleGeneralSettings)}
          onReset={() => reset()}
        >
          <Grid item xs={12} md={3}>
            <MuiSelect
              label={t('date_format')}
              name="date_format"
              defaultValue={watch('date_format')}
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {dateFormat?.map((item) => (
                <MenuItem value={item?.id || watch('date_format')}>{item.title}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('tax_id_length')}
              name="tax_id_length"
              control={control}
              placeholder="123456"
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('reg_number_length')}
              name="registration_number_length"
              placeholder="123456"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('mobile_number_length')}
              name="mobile_number_length"
              placeholder="123456"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSelect
              label={t('auto_logout_time')}
              name="auto_logout_time"
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {autoLogout?.map((item) => (
                <MenuItem value={item?.title}>{item.title}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSelect
              label={t('past_time_appointments')}
              name="past_time_appointments"
              control={control}
              rules={{
                required: false,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {pastAppointment?.map((item) => (
                <MenuItem value={item?.title}>{item.title}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={6} textAlign={'right'}>
            <Typography variant="body" sx={{ mr: 2 }}>
              {t('Check All')}
            </Typography>

            <MuiSwitch
              name="check_all"
              control={control}
              changehandler={handleCheckAll}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} container>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>1</BadgeCom>
                <Typography variant="body">{t('display_business_online')}</Typography>
              </Box>
              <MuiSwitch
                name="dispaly_in_online_booking"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>11</BadgeCom>
                <Typography variant="body">{t('display_address_online')}</Typography>
              </Box>
              <MuiSwitch
                name="dispaly_address_in_online_bookings"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>2</BadgeCom>
                <Typography variant="body">{t('appointment_reminder')}</Typography>
              </Box>

              <MuiSwitch
                name="send_appointment_reminders"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>12</BadgeCom>
                <Typography variant="body">{t('Allow Auto Bulk')}</Typography>
              </Box>

              <MuiSwitch
                name="allow_auto_bulk"
                changehandler={(e) => handleAutoBulk(e)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>3</BadgeCom>
                <Typography variant="body">{t('Bulk Allowed With Invoice')}</Typography>
              </Box>
              <MuiSwitch
                name="allow_bulk_wihtout_invoice"
                disabled={watch('allow_auto_bulk')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>13</BadgeCom>
                <Typography variant="body">{t('Bulk Allowed With Payment')}</Typography>
              </Box>

              <MuiSwitch
                name="allow_bulk_without_payment"
                disabled={watch('allow_auto_bulk')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>4</BadgeCom>
                <Typography item xs={12} md={6} sx={itemStyle}>
                  {t('Allow service order by multiple')}
                </Typography>
              </Box>

              <MuiSwitch
                name="so_by_multiple"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>14</BadgeCom>
                <Typography variant="body">{t('Allow service order by group')}</Typography>
              </Box>

              <MuiSwitch
                name="so_by_group"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>5</BadgeCom>
                <Typography variant="body">{t('Allow Tele-Health Appointments')}</Typography>
              </Box>

              <MuiSwitch
                name="allow_telehealth_appointment"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>15</BadgeCom>
                <Typography variant="body">{t('Show Added Clinical Notes Only')}</Typography>
              </Box>
              <MuiSwitch
                name="show_only_added_clinical_notes"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>6</BadgeCom>
                <Typography variant="body">{t('Edit Finilized Clinical Notes')}</Typography>
              </Box>

              <MuiSwitch
                name="edit_finilize_clinical_notes"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>16</BadgeCom>
                <Typography variant="body">{t('Allow Future Appt. Attendance')}</Typography>
              </Box>

              <MuiSwitch
                name="allow_future_appt_attendance"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>7</BadgeCom>
                <Typography variant="body">{t('Bulk Print Primary Doctor')}</Typography>
              </Box>

              <MuiSwitch
                name="bulk_print_primary_doctor"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>17</BadgeCom>
                <Typography variant="body">{t('Duplicate Approval Number')}</Typography>
              </Box>

              <MuiSwitch
                name="duplicate_approval_number"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>8</BadgeCom>
                <Typography variant="body">{t('Duplicate Payment Reference Number')}</Typography>
              </Box>

              <MuiSwitch
                name="duplicate_payment_reference_number"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>18</BadgeCom>
                <Typography variant="body">{t('Bulk appt. primary doctor')}</Typography>
              </Box>

              <MuiSwitch
                name="bulk_primary_doctor"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>9</BadgeCom>
                <Typography variant="body">{t('Create Invoice From Service Order')}</Typography>
              </Box>

              <MuiSwitch
                name="create_invoice_from_service_order"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>19</BadgeCom>
                <Typography variant="body">{t('Create Invoice From Appointment')}</Typography>
              </Box>

              <MuiSwitch
                name="create_invoice_from_appointment"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>10</BadgeCom>
                <Typography variant="body">{t('auto_inv_on_approvals')}</Typography>
              </Box>

              <MuiSwitch
                name="auto_invoices_on_approvals"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>20</BadgeCom>
                <Typography variant="body">{t('bulk_appt_approval_date')}</Typography>
              </Box>

              <MuiSwitch
                name="bulk_approval_date"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle} />
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>21</BadgeCom>
                <Typography variant="body">{t('Default Consume session on Appointment')}</Typography>
              </Box>

              <MuiSwitch
                name="default_consume_pkg_on_appt"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={itemStyle} />
            <Grid item xs={12} md={6} sx={itemStyle}>
              <Box sx={childStyle}>
                <BadgeCom>22</BadgeCom>
                <Typography variant="body">{t('Auto Consume Session for Existing Packages')}</Typography>
              </Box>

              <MuiSwitch
                name="auto_consume_existing_pkg"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>

          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text={t('update')} />
            {/* <MuiSubmitBtn
          bgColor="#FF706F"
          type="reset"
          endIcon={<FlipCameraAndroidIcon />}
          text={t("reset")}
        /> */}
          </Grid>
        </Grid>
      </PermissionsGate>
    </>
  );
};

export default GeneralSettings;

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};
const childStyle = { display: 'flex', alignItems: 'center', gap: 1 };
