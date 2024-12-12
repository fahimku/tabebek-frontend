import { Box, Typography } from "@mui/material"

const ProfileHeader = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                paddingBottom: '1rem',
                fontWeight: '600',
                '.text1': {
                    color: '#000',
                },
                '.text2': {
                    margin: '0 5px',
                    fontWeight: 'bold',
                    color: (t) => t?.palette.secondary.main,
                },
            }}
        >
            <Typography variant="h6" className="text1">
                Profile
            </Typography>
        </Box>
    )
}

export default ProfileHeader