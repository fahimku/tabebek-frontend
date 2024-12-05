import { Box } from '@mui/material'

const NoNotification = () => {
    return (
        <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <img
                src="/assets/icons/empty/no-notification.jpg"
                alt="No notifications"
                style={{
                    maxHeight: '500px',
                    maxWidth: '90%',
                    objectFit: 'contain'
                }}
            />
        </Box>
    )
}

export default NoNotification