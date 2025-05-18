import { MoreVert, RemoveRedEye } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText } from '@mui/material';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';

const EligibilityCheckAction = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    return (
        <>
            <IconButton onClick={(event) => handleOpen(event)}>
                <MoreVert />
            </IconButton>
            <DropDown ddlist={[]} control={anchorEl} setAnchorEl={setAnchorEl} >
                <MenuItem>
                    <ListItemIcon>
                        <RemoveRedEye fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>View Details</ListItemText>
                </MenuItem>

                <MenuItem >
                    <ListItemIcon>
                        <SendIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Submit Preauthorization</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <PrintIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Print UCAF</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <PrintIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Print OCAF</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <PrintIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Print DCAF</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <PrintIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Print Benefits</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <DownloadIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Download JSON Response</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <DownloadIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Download JSON Request</ListItemText>
                </MenuItem>
            </DropDown>
        </>
  )
}

export default EligibilityCheckAction