import * as React from 'react';
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useSelector } from 'react-redux';
import { UserSignIn } from './config/AuthApi';
import { handleOpenPasswordPrompt } from './config/AuthSlice';
import { useDispatch } from 'react-redux';

export default function ReEnterPasswordModal({ open, resumeIdleTimer }) {
  const dispatch = useDispatch();
  const { userData, deviceKey } = useSelector((state) => state.AuthSlice);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  React.useEffect(() => {
    const disableShortcuts = (event) => {
      if (
        event.key === 'F12' || // Block F12
        ((event.ctrlKey || event.metaKey) && event.key === 'u') || // Block Ctrl+U or Cmd+U
        ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'I') // Block Ctrl+Shift+I or Cmd+Option+I
      ) {
        event.preventDefault();
      }
    };

    if (open) {
      document.addEventListener('keydown', disableShortcuts);
    }

    return () => {
      document.removeEventListener('keydown', disableShortcuts);
    };
  }, [open]);

  const handleFormSubmit = (data) => {
    const body = { email: userData?.email, password: data?.password, login_type: 'web' || '', device_key: deviceKey };
    dispatch(UserSignIn(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          reset();
          dispatch(handleOpenPasswordPrompt(false));
          resumeIdleTimer();
        }
      });
  };

  const disableRightClick = (event) => {
    event.preventDefault();
  };

  return (
    <Dialog
      open={open}
      PaperProps={{
        component: 'form',
        onSubmit: handleSubmit(handleFormSubmit),
        noValidate: true, // This disables the default browser validation
      }}
      sx={{
        background: '#dbdbdbcc',
      }}
      onContextMenu={disableRightClick}
    >
      <DialogTitle>Re-enter Password</DialogTitle>
      <DialogContent>
        <DialogContentText>For security reasons, please re-enter your password to continue.</DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          id="password"
          name="password"
          label="Password"
          type="password"
          fullWidth
          focused
          variant="standard"
          {...register('password', { required: 'Password is required' })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
      </DialogContent>
      <DialogActions>
        <Button type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
