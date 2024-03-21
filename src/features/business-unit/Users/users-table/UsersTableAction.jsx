import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import { UserCloneStatus } from '../config/UsersSlice';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteUser, GetAllUsers } from '../config/UsersApi';

const UsersTableAction = ({ selectedItem, setSearch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { users } = roleHasPermissionList;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [actionId, setActionId] = React.useState('');
  const [openDelete, setOpenDelete] = React.useState(false);
  const [isConfirm, setIsConfirm] = React.useState(false);

  const body = {
    start_point: 0,
    limit: 80000,
    search: '',
  };

  React.useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteUser(actionId)).then(() => {
        dispatch(GetAllUsers(body));
        setIsConfirm(false);
        setOpenDelete(false);
        setSearch('');
      });
    }
  }, [isConfirm]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloneUser = () => {
    if (selectedItem?.user_type !== 'Company') {
      dispatch(UserCloneStatus(selectedItem?.id));
      navigate(`/users/create`);
    }
  };

  const handleUpdateUser = () => {
    if (selectedItem?.user_type !== 'Company') {
      dispatch(UserCloneStatus(selectedItem?.id));
      navigate(`/users/update/${selectedItem.id}`);
    }
  };

  const handleDeleteUser = () => {
    if (selectedItem?.user_type !== 'Company') {
      setActionId(selectedItem?.id);
      setOpenDelete(true);
    }
  };

  return (
    <>
      <Box display="flex">
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>

        {anchorEl && (
          <DropDown ddlist={[]} ddWidth="6rem" control={anchorEl} setcontrol={setAnchorEl}>
            {users?.add && <MenuItem onClick={() => handleCloneUser()}>Clone</MenuItem>}
            {users?.edit && <MenuItem onClick={() => handleUpdateUser()}>Edit</MenuItem>}
            {users?.delete && <MenuItem onClick={() => handleDeleteUser()}>Delete</MenuItem>}
          </DropDown>
        )}
      </Box>

      {openDelete && (
        <MuiModal size="xs" isdelete={setIsConfirm} open={openDelete} close={() => setOpenDelete(false)}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};
export default UsersTableAction;
