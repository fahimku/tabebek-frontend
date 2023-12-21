import { Grid, Typography } from '@mui/material';
import React, { useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddUpdateBreakTable from './AddUpdateBreakTable';
import { GetClassDocs, GetClassSpeciality } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import { handleApptBreakTime } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { toast } from 'react-toastify';

const AddUpdateBreakTime = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { selectedBreakTime } = useSelector((state) => state?.AppointmentSlice);
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      start_time: '',
      end_time: '',
      staff_id: '',
    },
  });

  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);
  console.log(subSpList);

  const handleSpChange = (newValue) => {
    setValue('sub_speciality_id', null);
    setSubSpList(newValue?.sub_specialities);
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: watch('start_date') ? getDateFormate(watch('start_date')) : '',
    };
    dispatch(GetClassDocs(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data);
        }
      });
  };

  const handleStaffChange = (newValue) => {
    console.log(newValue);
  };

  const handleGoBack = () => {
    setIsEdit(false);
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
        }
      });
  };

  const handleAddMore = () => {
    if (!watch('staff_id')?.id) setError('staff_id', true);
    // toast.warn('please select doctor first');
    else
      dispatch(
        handleApptBreakTime({
          check: 'add',
          obj: {},
        })
      );
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
            </HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            list={spList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => handleSpChange(newValue)}
            onOpen={() => handleSpOpen()}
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
            list={subSpList || []}
            disabled={!watch('speciality_id')}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleSubSpChange(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            list={docList || []}
            disabled={!watch('sub_speciality_id')}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleStaffChange(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <AddUpdateBreakTable data={selectedBreakTime} docObj={watch('staff_id')} />
        </Grid>
        <Grid item xs={12} md={4} lg={3}>
          <MuiSubmitBtn
            variant="text"
            type="button"
            width="7rem"
            height="2.2rem"
            marginLeft="0px"
            text={t('Add More')}
            startIcon={<AddIcon />}
            onClick={() => handleAddMore()}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => setIsEdit(false)} />
          <MuiSubmitBtn variant="contained" type="submit" text={t('Save')} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateBreakTime;
// getOptionDisabled={(value) => {
//     if (watch('start_time')) {
//       return value?.status || toSeconds(`${value?.time}`) <= toSeconds(`${watch('start_time')?.time}`);
//     } else {
//       return false;
//     }
//   }}
