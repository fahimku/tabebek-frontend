import React, { useState } from 'react';
import { pWrapper } from '../AddUpdatePatient';
import { Box } from '@mui/material';
import AddUpdatePatientComment from './add-update-patient-comments';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import PatientCommentList from './patient-comment-table';

const PatientComments = () => {
  const dispatch = useDispatch();
  const { isAddComment } = useSelector((state) => state?.PatientSlice);

  return (
    <>
      <Box sx={pWrapper}>{isAddComment ? <AddUpdatePatientComment /> : <PatientCommentList />}</Box>
    </>
  );
};

export default PatientComments;
