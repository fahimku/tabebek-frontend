import React from 'react';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';

const AddUpdateSpeciality = () => {
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_ids: [],
      classification_id: '',
      assign_service_invoice: null,
      chief_complaint_required: null,
      assessment_required: null,
      dental_tab_activity_required: null,
      triage_tab_required: null,
    },
  });
  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} >
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/services/speciality" />
              <HeadTitle>{t('Specialities')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              disableClearable={true}
              list={[]}
              getOptionLabel={(option) => option.name || ''}
              // changehandler={(newValue) => {
              //   setspecialitiesObj({
              //     ...specialitiesObj,
              //     speciality_id: newValue,
              //     sub_speciality_ids: [],
              //   });
              //   dispatch(GetSubSpecialities(newValue.id));
              // }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="sub_speciality_id"
              label={t('Sub Speciality')}
              disableClearable={true}
              list={[]}
              getOptionLabel={(option) => option.name || ''}
              // changehandler={(newValue) => {
              //   setspecialitiesObj({
              //     ...specialitiesObj,
              //     sub_speciality_ids: newValue,
              //   });
              // }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="classification"
              label={t('Classification')}
              disableClearable={true}
              list={[]}
              getOptionLabel={(option) => option.name || ''}
              // changehandler={(newValue) => {
              //   setspecialitiesObj({
              //     ...specialitiesObj,
              //     sub_speciality_ids: newValue,
              //   });
              // }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiCheckBox
              name="assign_service_invoice"
              label={t('assign_service_to_invoice')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <br />
            <MuiCheckBox
              name="chief_complaint_required"
              label={t('chief_complaint')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <br />
            <MuiCheckBox
              name="assessment_required"
              label={t('assessment_required')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <br />
            <MuiCheckBox
              name="dental_tab_activity_required"
              label={t('dental_tab_activity_required')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <br />
            <MuiCheckBox
              name="triage_tab_required"
              label={t('triage_tab_required')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              text="Cancel"
              type="button"
              // width="5rem"
              // height="2rem"
              textSize="16px"
              // onClick={() => handleReset()}
            />
            <MuiSubmitBtn
              text="Save"
              variant="contained"
              // width="5rem"
              // height="2rem"
              textSize="16px"
              // onClick={() => handleSpeciality()}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateSpeciality;
