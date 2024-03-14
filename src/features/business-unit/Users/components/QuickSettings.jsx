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
      is_hide_schedule_on_app: true,
    },
  });
  const { singleUserData } = useSelector((state) => state.UsersSlice);

  useEffect(() => {
    if (singleUserData?.id || id) {
      dispatch(GetQuickSettings(singleUserData?.id || id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('see_income', data?.see_income || false);
          setValue('allow_status_change', data?.allow_status_change || false);
          setValue('make_dimension', data?.make_dimension || false);
          setValue('is_practitioner', data?.is_practitioner || false);
          setValue('allow_multiple_appointments', data?.allow_multiple_appointments || false);
          setValue('is_pos', data?.is_pos || false);
          setValue('inventory_request', data?.inventory_request || false);
          setValue('is_medical_director', data?.is_medical_director || false);
        });
    }
  }, []);

  const handleAddQuickSettings = (data) => {
    console.log(data);
    dispatch(
      AddUpdateQuickSettings({
        user_id: singleUserData?.id || id,
        see_income: data?.see_income,
        allow_status_change: data?.allow_status_change,
        make_dimension: data?.make_dimension,
        is_practitioner: data?.is_practitioner,
        allow_multiple_appointments: data?.allow_multiple_appointments,
        is_pos: data?.is_pos,
        inventory_request: data?.inventory_request,
        is_medical_director: data?.is_medical_director,
      })
    ).then(() => {
      dispatch(GetQuickSettings(singleUserData?.id || id));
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
              label={t('Hide schedule on application?')}
              name="is_hide_schedule_on_app"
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
