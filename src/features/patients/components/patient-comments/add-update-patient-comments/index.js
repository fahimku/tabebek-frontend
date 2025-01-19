import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { AddPatientComment, UpdatePatientComment } from 'src/features/patients/config/PatientApi';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import { useForm } from 'react-hook-form';
import MuiSwitch from 'src/components/form/MuiSwitch';

const AddUpdatePatientComment = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { singlePatientView, UpdateCommentobj } = useSelector((state) => state.PatientSlice);
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      comment: '',
      status:false,
    },
  });

  const pId = singlePatientView?.id || id;

  useEffect(() => {
    if (UpdateCommentobj?.id) {
      setValue('comment', UpdateCommentobj?.comment || '');
      setValue('status', UpdateCommentobj?.status);
    }
  }, [UpdateCommentobj?.id]);

  console.log(UpdateCommentobj)

  // const handleCommentChange = (newValue) => {
  //   setComment(newValue);
  // };

  const handleSubmitComment = (data) => {
    const body = {
      id: UpdateCommentobj?.id,
      obj: {
        patient_id: pId || '',
        comment: data?.comment,
        status:data?.status,
        activity_logs: {
          check: 'addUpdate',
          id: `comment`,
          newLog: data?.comment,
          updatedBy: userData?.name,
          prevValue: '',
        },
      },
    };
    if (UpdateCommentobj?.id) {
      dispatch(UpdatePatientComment(body)).then(() => {
        dispatch(
          handlePatientComment({
            check: 'isAdd',
            newValue: false,
          })
        );
      });
    } else {
      dispatch(AddPatientComment(body?.obj)).then(() => {
        dispatch(
          handlePatientComment({
            check: 'isAdd',
            newValue: false,
          })
        );
      });
    }
  };

  const handleGoBack = () => {
    dispatch(
      handlePatientComment({
        check: 'isAdd',
        newValue: false,
      })
    );
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleSubmitComment(data))}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
              {UpdateCommentobj?.id ? t('Update Comment') : t('Add Comment')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="comment"
            label={t('Comment')}
            rows={3}
            multiline={true}
            isRequired={true}
            // changehandler={(newValue) => handleCommentChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6} sx={{display:"flex",justifyContent:"space-between",alignItems:"center"}} >
          <Typography variant='body'  >
            Status
          </Typography>
          <MuiSwitch
            name="status"
            changehandler={e => setValue("status",e.target.checked)}
            control={control}
            rules={{
              required:false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" width="7rem" text="Save" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdatePatientComment;
