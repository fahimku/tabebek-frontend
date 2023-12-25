import { Grid, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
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
import { toast } from 'react-toastify';
import { getDateFormate, getToday } from 'src/constants/helper';
import { handleDocBreakTimeList } from '../config/DocBreakTimeSlice';
import { AddDocBreakTime } from '../config/DocBreakTimeApi';

const AddUpdateBreakTime = ({ setIsEdit }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { selectedBreakTime, docBreakTimeObj } = useSelector((state) => state?.DocBreakTimeSlice);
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
      speciality_id: '',
      sub_speciality_id: '',
      start_time: '',
      end_time: '',
      staff_id: '',
    },
  });

  console.log(docBreakTimeObj);

  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  useEffect(() => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
          var findSpObj = data?.data?.find((i) => i?.id === docBreakTimeObj?.speciality_information?.id);
          setSubSpList(findSpObj?.sub_specialities);
          var findSubSpObj = findSpObj?.sub_specialities?.find(
            (i) => i?.id === docBreakTimeObj?.sub_speciality_information?.id
          );
          setValue('speciality_id', findSubSpObj);
          handleSubSpChange(findSubSpObj);
          setValue('staff_id', docBreakTimeObj?.user_information);
        }
      });
  }, []);

  const handleSpChange = (newValue) => {
    setValue('sub_speciality_id', null);
    setSubSpList(newValue?.sub_specialities);
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: getDateFormate(getToday()),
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
    // console.log(newValue);
    clearErrors('staff_id');
    if (!newValue) {
      dispatch(handleDocBreakTimeList());
    }
  };

  const handleGoBack = () => {
    handleReset();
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
    else {
      dispatch(
        handleDocBreakTimeList({
          check: 'add',
          obj: {
            start_time: null,
            end_time: null,
            reason: '',
          },
        })
      );

      dispatch(
        handleDocBreakTimeList({
          check: 'timeList',
          doctor: watch('staff_id'),
        })
      );
    }
  };

  const handleAddBreak = (data) => {
    var arr = selectedBreakTime?.map((i) => ({
      start_time: i?.start_time?.time,
      end_time: i?.end_time?.time,
      reason: i?.reason,
    }));
    const body = {
      user_id: data?.staff_id?.id,
      speciality_id: data?.speciality_id?.id,
      sub_speciality_id: data?.sub_speciality_id?.id,
      break_date: getDateFormate(getToday()),
      break_time: arr,
    };
    // console.log({ body, data, selectedBreakTime });

    dispatch(AddDocBreakTime(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleReset();
        }
      });
  };

  const handleReset = () => {
    reset();
    dispatch(handleDocBreakTimeList());
    setIsEdit(false);
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAddBreak(data))}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
              Add Break Time
            </HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            isRequired={true}
            list={spList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => handleSpChange(newValue)}
            onOpen={() => handleSpOpen()}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="sub_speciality_id"
            isRequired={true}
            label={t('Sub Speciality')}
            list={subSpList || []}
            disabled={!watch('speciality_id')}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleSubSpChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            isRequired={true}
            list={docList || []}
            disabled={!watch('sub_speciality_id')}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleStaffChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <AddUpdateBreakTable data={selectedBreakTime} docId={watch('staff_id')?.id} control={control} />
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
          <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => handleReset()} />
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
