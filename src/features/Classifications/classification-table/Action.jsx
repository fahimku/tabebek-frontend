import { IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { DeleteClassifications, GetClassifications } from '../config/ClassificationApi';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';

const Action = ({ index, data }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClassifications(data?.id)).then(() => {
        dispatch(GetClassifications());
      });

      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  return (
    <>
      <IconButton onClick={() => setOpenDelete(true)}>
        <DeleteIcon />
      </IconButton>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};
export default Action;
