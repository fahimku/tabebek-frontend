import React, { useState } from "react";
import {
    IconButton,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from "@mui/material";
import {
    MoreVert,
    Visibility,
    HelpOutline,
    SatelliteAlt,
    Block,
    Comment,
    Print,
    Forum,
    Send,
    Download,
    History,
    Check
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const PreauthorizationListAction = ({ row }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [openHistory, setOpenHistory] = useState(false);
    const [openCommunication, setOpenCommunication] = useState(false);
    const navigate = useNavigate();
    const open = Boolean(anchorEl);

    const status = row.pre_auth_status?.toLowerCase() || "";
    const isPrepared = status === "prepared";
    const allowedPrintStatuses = ["approved", "not required", "prepared", "partially approved"];
    const showPrintOptions = allowedPrintStatuses.includes(status);

    const statusConfig = {
        showView: ["approved", "cancel", "not required", "partially approved", "error", "queued", "cancelled"].includes(status),
        viewLabel: isPrepared ? "View/Edit" : "View Details/Response",
        showReuse: ["approved", "cancel", "not required", "partially approved", "error", "queued", "cancelled"].includes(status),
        showStatus: ["approved", "cancel", "not required", "partially approved", "error", "queued", "cancelled"].includes(status),
        showCancel: ["approved", "cancel", "not required", "partially approved", "error", "queued"].includes(status),
        showFollowup: true,
        showNewCommunication: true,
        showCommunications: true,
        showHistory: true,
        showSubmit: isPrepared,
        showUCAFOptions: isPrepared,
    };

    const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    const handleViewPreauthorization = () => {
        navigate(`/preauthorization/preauthorization-list/view/${row?.preauthinspro_id}`);
        handleMenuClose();
    };

    const handleCancel = () => {
        setOpenDelete(true);
        handleMenuClose();
    };

    const handleConfirm = () => setOpenDelete(false);
    const handleOpenHistoryLog = () => setOpenHistory(true);
    const handleSendCommunication = () => setOpenCommunication(true);

    return (
        <>
            <IconButton onClick={handleMenuOpen}>
                <MoreVert />
            </IconButton>

            <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
                {statusConfig.showView && (
                    <MenuItem onClick={handleViewPreauthorization}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Visibility fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={statusConfig.viewLabel} />
                    </MenuItem>
                )}

                {statusConfig.showReuse && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <HelpOutline fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Reuse" />
                    </MenuItem>
                )}

                {statusConfig.showStatus && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <SatelliteAlt fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Status" />
                    </MenuItem>
                )}

                {statusConfig.showCancel && (
                    <MenuItem onClick={handleCancel}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Block fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Cancel" />
                    </MenuItem>
                )}

                {statusConfig.showFollowup && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Comment fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Followup" />
                    </MenuItem>
                )}

                {showPrintOptions && [
                    <MenuItem key="print-dcaf">
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Print fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Print DCAF" />
                    </MenuItem>,
                    <MenuItem key="print-ucaf">
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Print fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Print UCAF" />
                    </MenuItem>,
                    <MenuItem key="print-ocaf">
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Print fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Print OCAF" />
                    </MenuItem>
                ]}

                {statusConfig.showCommunications && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Forum fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Communications" />
                    </MenuItem>
                )}

                {statusConfig.showNewCommunication && (
                    <MenuItem onClick={handleSendCommunication}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Send fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="New Communication" />
                    </MenuItem>
                )}

                <MenuItem>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <Download fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Download JSON Request" />
                </MenuItem>

                <MenuItem>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <Download fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Download JSON Response" />
                </MenuItem>

                {statusConfig.showHistory && (
                    <MenuItem onClick={handleOpenHistoryLog}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <History fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="History Log" />
                    </MenuItem>
                )}

                {statusConfig.showSubmit && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Check fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="Submit" />
                    </MenuItem>
                )}

                {statusConfig.showUCAFOptions && (
                    <MenuItem>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <Print fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary="UCAF Options" />
                    </MenuItem>
                )}
            </DropDown>

            
        </>
    );
};

export default PreauthorizationListAction;