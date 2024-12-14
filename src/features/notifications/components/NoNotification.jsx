import { Box } from '@mui/material'

const NoNotification = () => {
    return (
        <Box
            sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: "100%",
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                p: { xs: 2, sm: 3 },
                zIndex: 0
            }}
        >
            <img
                src="/assets/icons/empty/no-notification.jpg"
                alt="No notifications"
                style={{
                    maxHeight: "50%",
                    maxWidth: '100%',
                    height: "100%",
                    objectFit: 'contain',
                    borderRadius: '8px',
                }}
            />
        </Box>

    )
}

export default NoNotification