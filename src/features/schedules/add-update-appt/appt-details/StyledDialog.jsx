import React, { useRef, useState, useEffect } from "react";
import { Box, Typography, IconButton, useMediaQuery, useTheme, Divider } from "@mui/material";
import { Close } from "@mui/icons-material";

const StyledDialog = ({
    open,
    handleClose,
    children,
}) => {
    const theme = useTheme();
    const dialogRef = useRef(null);
    const [dialogWidth, setDialogWidth] = useState(0);

    const isMediumOrSmaller = useMediaQuery(theme.breakpoints.down("lg"));
    const isMediumScreen = useMediaQuery("(max-width:1530px)");

    let sidebarWidth = isMediumScreen ? "30%" : "50%";

    // Measure content width after rendering
    useEffect(() => {
        if (dialogRef.current) {
            setDialogWidth(dialogRef.current.offsetWidth);
        }
    }, [open]);

    // Early return if dialog is not open or is too small
    if ( isMediumOrSmaller) return null;

    return (
        <Box
            ref={dialogRef}
            sx={{
                position: "fixed",
                top: "10%",
                left:!open  ? "100%" : `calc(${sidebarWidth} - ${dialogWidth}px)`,
                zIndex: -1,
                bgcolor: "background.paper",
                boxShadow: 3,
                borderRadius: 2,
                padding: 2,
                minWidth: "300px",
                maxWidth: "300px",
                overflowY: "auto",
                transition: "left 0.3s ease-in-out",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                }}
            >
                <Typography color="secondary" variant="h6">
                    Patient Comments
                </Typography>
                <IconButton size="small" onClick={handleClose}>
                    <Close />
                </IconButton>
            </Box>
            <Divider />
            <Box
                sx={{
                    overflowY: "scroll",
                    maxHeight: "500px",
                    height: "90%",
                    mt: 1,
                }}
            >
                {children || <Typography>No content available.</Typography>}
            </Box>
        </Box>
    );
};

export default StyledDialog; 