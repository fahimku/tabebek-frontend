import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useEffect, useState } from 'react';
import AddUpdateAccountTag from '../AddUpdateAccountTag';
import EditIcon from '@mui/icons-material/Edit';
import { t } from 'i18next';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import { DeleteSingleTag } from 'src/features/accounts/config/AccountsApi';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleTagList } from 'src/features/accounts/config/AccountsSlice';

const TagTableAction = ({ row }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);

  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteSingleTag(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleTagList({
                check: 'delete',
                item: row,
              })
            );
            setIsConfirm(false);
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleDelete = () => {
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="6rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              setMenu(null);
              setShow(true);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Edit')}</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleDelete()}>
            <ListItemIcon>
              <DeleteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('Delete')}</ListItemText>
          </MenuItem>
        </DropDown>
      )}
      {show && <AddUpdateAccountTag open={show} close={() => setShow(false)} item={row} />}
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};

export default TagTableAction;
