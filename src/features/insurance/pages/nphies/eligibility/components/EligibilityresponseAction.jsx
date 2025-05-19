import React, { useState } from 'react';
import {
    IconButton,
    ListItemIcon,
    ListItemText,
    MenuItem
} from '@mui/material';
import {
    MoreVert,
    ScreenshotMonitor,
    Send,
    Print,
} from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';

const EligibilityresponseAction = () => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleClose = () => setAnchorEl(null);

    const menuItems = [
        {
            label: 'Take Screenshot',
            icon: <ScreenshotMonitor fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Take Screenshot');
            }
        },
        {
            label: 'Submit Preauthorization',
            icon: <Send fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Submit Preauthorization');
            }
        },
        {
            label: 'Print DCAF',
            icon: <Print fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Print DCAF');
            }
        },
        {
            label: 'Print OCAF',
            icon: <Print fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Print OCAF');
            }
        },
        {
            label: 'Print UCAF',
            icon: <Print fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Print UCAF');
            }
        },
        {
            label: 'Print Benefits Table',
            icon: <Print fontSize="small" />,
            onClick: () => {
                handleClose();
                console.log('Print Benefits Table');
            }
        }
    ];

    return (
        <>
            <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
                <MoreVert />
            </IconButton>

            <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
                {menuItems.map((item, index) => (
                    <MenuItem key={index} onClick={item.onClick}>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText>{item.label}</ListItemText>
                    </MenuItem>
                ))}
            </DropDown>
        </>
    );
};

export default EligibilityresponseAction;
