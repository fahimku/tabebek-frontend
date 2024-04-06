import React, { useEffect } from 'react';
import { FormGroup, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AddUpdateQuickSettings, GetQuickSettings } from '../config/UsersApi';
import { useParams } from 'react-router-dom';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { BtnWrapper } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';

const QuickSettings = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      see_income: false,
      allow_status_change: false,
      make_dimension: false,
      is_practitioner: false,
      allow_multiple_appointments: false,
      is_pos: false,
      inventory_request: false,
      is_medical_director: false,
      schedule_on_app: true,
      schedule_on_web: true,
      is_department_director: false,
      allow_referral: false,
      across_specialty_referral: false,
      send_daily_appointment_email: false,
      is_tele_health: false,
      inactive_user: false,
    },
  });
  const { singleUserData } = useSelector((state) => state.UsersSlice);

  const updateQuickSett = (data) => {
    setValue('see_income', data?.see_income || false);
    setValue('allow_status_change', data?.allow_status_change || false);
    setValue('make_dimension', data?.make_dimension || false);
    setValue('is_practitioner', data?.is_practitioner || false);
    setValue('allow_multiple_appointments', data?.allow_multiple_appointments || false);
    setValue('is_pos', data?.is_pos || false);
    setValue('inventory_request', data?.inventory_request || false);
    setValue('is_medical_director', data?.is_medical_director || false);
    setValue('schedule_on_app', data?.schedule_on_app || false);
    setValue('schedule_on_web', data?.schedule_on_web || false);
    setValue('is_department_director', data?.is_department_director || false);
    setValue('allow_referral', data?.allow_referral || false);
    setValue('across_specialty_referral', data?.across_specialty_referral || false);
    setValue('send_daily_appointment_email', data?.send_daily_appointment_email || false);
    setValue('is_tele_health', data?.is_tele_health || false);
    setValue('inactive_user', data?.inactive_user === 'Active' ? false : true);
  };

  useEffect(() => {
    if (singleUserData?.id || id) {
      dispatch(GetQuickSettings(singleUserData?.id || id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            updateQuickSett(data?.data);
          }
        });
    }
  }, []);

  const handleAddQuickSettings = (data) => {
    // console.log(data);
    const body = {
      user_id: singleUserData?.id || id,
      see_income: data?.see_income,
      allow_status_change: data?.allow_status_change,
      make_dimension: data?.make_dimension,
      is_practitioner: data?.is_practitioner,
      allow_multiple_appointments: data?.allow_multiple_appointments,
      is_pos: data?.is_pos,
      inventory_request: data?.inventory_request,
      is_medical_director: data?.is_medical_director,
      schedule_on_app: data?.schedule_on_app,
      schedule_on_web: data?.schedule_on_web,
      is_department_director: data?.is_department_director,
      allow_referral: data?.allow_referral,
      across_specialty_referral: data?.across_specialty_referral,
      send_daily_appointment_email: data?.send_daily_appointment_email,
      inactive_user: data?.inactive_user ? 'InActive' : 'Active',
    };
    dispatch(AddUpdateQuickSettings(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          updateQuickSett(body);
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleAddQuickSettings)}>
        <Grid item xs={12} lg={3}>
          <FormGroup>
            <MuiCheckBox
              label={t('Can See Income?')}
              name="see_income"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Allow Status Change?')}
              name="allow_status_change"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Make Dimension?')}
              name="make_dimension"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Is Practitioner?')}
              name="is_practitioner"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Is Department Director?')}
              name="is_department_director"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Show schedule on application?')}
              name="schedule_on_app"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Show schedule on web?')}
              name="schedule_on_web"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Allow Tele-Health Appointments?')}
              name="is_tele_health"
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <Grid item xs={12} lg={3}>
          <FormGroup>
            <MuiCheckBox
              label={t('Allow Multiple Appointments?')}
              name="allow_multiple_appointments"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Is Point of sale(POS)?')}
              name="is_pos"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Inventory Request?')}
              name="inventory_request"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Is Medical Director?')}
              name="is_medical_director"
              control={control}
              rules={{
                required: false,
              }}
            />

            <MuiCheckBox
              label={t('Allow Referral?')}
              name="allow_referral"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Across Specialty Referral?')}
              name="across_specialty_referral"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Send Daily Appointment Email?')}
              name="send_daily_appointment_email"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              label={t('Inactive User')}
              name="inactive_user"
              control={control}
              rules={{
                required: false,
              }}
            />
          </FormGroup>
        </Grid>
        <BtnWrapper item xs={12}>
          <MuiSubmitBtn variant="contained" text={t('save')} />
        </BtnWrapper>
      </Grid>
    </>
  );
};

export default QuickSettings;
