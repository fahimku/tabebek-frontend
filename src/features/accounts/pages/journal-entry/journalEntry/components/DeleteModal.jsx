 

import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'; 
import { JournalDelete } from '../../config/JournalApi';

const DeleteModal = ({ fetchList, show, row,setShow }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  // const [show, setShow] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      delete_reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
      journal_entry_id: [row?.id],
    };
    dispatch(JournalDelete(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          fetchList();
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
        }
      });
  };

  return (
    <>
      {/* <MenuItem onClick={() => setShow(true)}>Delete</MenuItem> */}
      <MuiDialog close={() => setShow(false)} open={show} title={t('Delete Reason')} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleDeleteWithReason(data))}
        >
          <Grid item xs={12}>
            <MuiAutoComplete
              label="Delete reason"
              name="delete_reason"
              placeholder="select reason"
              list={deleteReason}
              getOptionLabel={(option) => option?.title || ''}
              changehandler={(newValue) => {
                if (newValue?.title === 'Others') {
                  setIsComment(true);
                } else {
                  setIsComment(false);
                }
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t('Comment')}
              name="delete_comments"
              multiline={true}
              rows={3}
              isRequired={isComment}
              control={control}
              rules={{
                required: isComment,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn text="save" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default DeleteModal;
// export default DraftDeleteReasonModal;
const deleteReason = [
  {
    id: 64,
    title: 'Duplicate',
  }, 
  {
    id: 71,
    title: 'Others',
  },
];
