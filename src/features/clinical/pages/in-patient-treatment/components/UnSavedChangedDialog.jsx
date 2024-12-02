import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { Divider } from '@mui/material';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));

export default function UnSavedChangedDialog({ openDialog, handleClose, handleSaveAsDraft }) {


    return (

        <BootstrapDialog
            // onClose={handleClose}
            aria-labelledby="customized-dialog-title"
            open={openDialog}
        >
            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                Do you want to leave this page ?
            </DialogTitle>
            {/* <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={(theme) => ({
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: theme.palette.grey[500],
                })}
            >
                <CloseIcon />
            </IconButton> */}
            <Divider />
            <DialogContent>
                <Typography sx={{ fontSize: 18, fontWeight: 'bold' }}>
                    You have unsaved changes that will be lost if you leave this page
                </Typography>

            </DialogContent>
            <DialogActions>
                <Button variant='contained' onClick={handleSaveAsDraft}>
                    Save Modification
                </Button>

                <Button onClick={handleClose}>
                    Cancel
                </Button>
            </DialogActions>
        </BootstrapDialog>
    );
}
