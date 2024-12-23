import React, { useState } from 'react';
// import { pWrapper } from '../AddUpdatePatient';
import { Box } from '@mui/material';
import AddUpdateComment from './add-update-comments';
import { useSelector, useDispatch } from 'react-redux';
import CommentList from './comment-table';

const Comments = ({ disabledStatus }) => {
  const dispatch = useDispatch();
  const [ID, setID] = useState('');
  const { isAddComment } = useSelector((state) => state?.PatientSlice);

  return (
    <>
      <Box>
        {isAddComment ? (
          <AddUpdateComment setID={setID} ID={ID} disabledStatus={disabledStatus} />
        ) : (
          <CommentList setID={setID} ID={ID} disabledStatus={disabledStatus} />
        )}
      </Box>
    </>
  );
};

export default Comments;
