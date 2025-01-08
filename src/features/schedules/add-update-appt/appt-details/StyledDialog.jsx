import React, { useRef, useState, useEffect } from "react";
import { Box, Typography, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { Close } from "@mui/icons-material";

const StyledDialog = ({
    open,
    handleClose,
    children,
}) => {
    const theme = useTheme();
    const isMediumOrSmaller = useMediaQuery(theme.breakpoints.down("lg"));
    const dialogRef = useRef(null); // Ref for dialog content
    const [dialogWidth, setDialogWidth] = useState(0); // State to store content width

    // Measure content width after rendering
    useEffect(() => {
        if (dialogRef.current) {
            setDialogWidth(dialogRef.current.offsetWidth); // Measure width of the content
        }
    }, [open]);

    const ismediumScreen = useMediaQuery("(max-width:1530px)");

    
    let sidebarWidth = ismediumScreen ? "30%" : "50%";
   
    if (!open || isMediumOrSmaller) return null;

    return (
        <Box
            ref={dialogRef}
            sx={{
                position: "fixed",
                top: "10%", 
                left: `calc(${sidebarWidth} - ${dialogWidth}px)`, 
                zIndex: 1200, 
                bgcolor: "background.paper", 
                boxShadow: 3, 
                borderRadius: 2, 
                padding: 2,
                minWidth: "300px",
                maxWidth:"300px" , 
                overflowY: "auto", 
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Box sx={{flex:1}} />
                <IconButton size="small" onClick={handleClose}>
                    <Close />
                </IconButton>
            </Box>

            <Box>{children || "This is the dialog content."}</Box>
        </Box>
    );
};

export default StyledDialog;
