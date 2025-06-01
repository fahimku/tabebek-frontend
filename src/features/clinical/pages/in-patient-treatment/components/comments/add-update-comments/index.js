import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { AddPatientComment, UpdatePatientComment } from 'src/features/patients/config/PatientApi';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { HeadTitle, TitleWrapper, backIconStyle } from 'src/services/shared/sharedStyle';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import { useForm } from 'react-hook-form';
import { addDoctorClinicComment, updateDoctorClinicComment } from 'src/features/clinical/config/ClinicalApi';
import { handleClinicalActivityLogs, handleResetAllClinical } from 'src/features/clinical/config/ClinicalSlice';

const AddUpdateComment = ({ disabledStatus }) => {
  const dispatch = useDispatch();
  // const { id } = useParams();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const pId = pathname?.split('/')[4];
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { singlePatientView, UpdateCommentobj } = useSelector((state) => state.PatientSlice);
  const { SingleAptClinicObj, activityLogs } = useSelector((state) => state.ClinicalSlice);

  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      comment: '',
    },
  });

  useEffect(() => {
    if (UpdateCommentobj?.id) {
      setValue('comment', UpdateCommentobj?.comment || '');
    }
    dispatch(handleResetAllClinical());
  }, [UpdateCommentobj?.id]);

  const handleCommentChange = (newValue,) => {
    // setComment(newValue);
    if(newValue) {
      dispatch(
        handleClinicalActivityLogs({
          check: 'addUpdate',
          id: "Clinical Comments",
          newLog: newValue || 'N/A',
          updatedBy: userData?.name || "",
          prevValue: UpdateCommentobj ? UpdateCommentobj?.comment === "<p><br></p>" ? 'N/A' : UpdateCommentobj?.comment : 'N/A',
        })
      );
    }
  };

  const handleSubmitComment = (data) => {
    const body = {
      patient_id: pId,
      comment: watch('comment'),
      activity_logs: activityLogs?.length ? activityLogs : "",
      staff_id: SingleAptClinicObj?.staff_id,
      appointment_id: aptId,
      // {
      //   check: 'addUpdate',
      //   id: `comment`,
      //   newLog: data?.comment,
      //   updatedBy: userData?.name,
      //   prevValue: '',
      // },
    };
    if (UpdateCommentobj?.id) {
      dispatch(updateDoctorClinicComment({ id: UpdateCommentobj?.id, ...body }))
            .unwrap()
            .then(({ data }) => {
              dispatch(
                handlePatientComment({
                  check: 'isAdd',
                  newValue: false,
                })
              );
            });
    } else {
      dispatch(addDoctorClinicComment(body))
            .unwrap()
            .then(({ data }) => {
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
            disabled={disabledStatus}
            multiline={true}
            isRequired={true}
            changehandler={(newValue) => handleCommentChange(newValue)}
            control={control}
            rules={{
              required: true,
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

export default AddUpdateComment;
