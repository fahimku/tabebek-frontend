import { Comment } from '@mui/icons-material';
import { Box, IconButton, useMediaQuery, useTheme } from '@mui/material';
import React from 'react'
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

const ShowBtnComment = ({ watch, setOpen, open, onClick }) => {
    const theme = useTheme();
    const ismediumScreen = useMediaQuery("(max-width:1530px)");
    const isMediumOrSmaller = useMediaQuery(theme.breakpoints.down("lg"));
    
    let sidebarWidth = ismediumScreen ? "30%" : "50%";

  return (
        watch("patient_id")?.id && watch("patient_id")?.comment_status && !open &&!isMediumOrSmaller &&  <Box sx={{
            position: "fixed",
            top: "10%",
            left: `calc(${sidebarWidth} - 40px)`, 
            width: "40px", 
            height: "40px",
            background: t => t.palette.background.paper,
            borderRadius: "50% 0 50% 50%"
            }} onClick={() => setOpen(true)} >
            <HtmlTooltip title="show Patient Comment" >
                <IconButton onClick={onClick}>
                    <Comment />
                </IconButton>
            </HtmlTooltip>
        </Box>
    )
}

export default ShowBtnComment