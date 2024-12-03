import { Box, Typography, useTheme } from '@mui/material'
import React from 'react'

const EmptyConversation = () => {
    const theme = useTheme()
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return 'Good Morning';
        if (hour >= 12 && hour < 17) return 'Good Afternoon';
        if (hour >= 17 && hour < 22) return 'Good Evening';
        return 'Good Night';
      };
    
  return (
    <Box sx={{width:"100%", height:"100%", display:"flex", justifyContent:"center", alignItems:"center"}}>
    <Box sx={{padding:theme.spacing(0 , 3), display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}} >
      <img src="/assets/icons/empty/ic-chat-active.svg" style={{maxWidth:"160px", width:"100%"}} />
      <Typography variant="h6" sx={{color:"text.disabled", mt:theme.spacing(1)}}>
        {getGreeting()}
      </Typography>
      <Typography variant="cpation" sx={{color:"text.disabled" , mt:theme.spacing(1)}}>Write something awesome...</Typography>
    </Box>
    </Box>
  )
}

export default EmptyConversation