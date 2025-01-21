import { Box, Typography } from "@mui/material";

const BadgeCom = ({children}) => {
    return (
        <Box sx={{display:"flex",justifyContent:"center", alignItems:"center", width:20, height:20, borderRadius:"50%" , border:t => `2px solid ${t.palette.primary.main}`}}>
            <Typography variant="caption" fontWeight="bold" >{children}</Typography>
        </Box>
    )
}

export default BadgeCom;