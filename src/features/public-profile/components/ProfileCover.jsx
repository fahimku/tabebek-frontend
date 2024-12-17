import { CameraAlt } from "@mui/icons-material";
import { alpha, Box, IconButton, styled, Typography } from "@mui/material";
import { useState } from "react";
import MyAvatar from "src/components/MyAvatar";



const RootStyle = styled('div')(({ theme }) => ({
    '&:before': {
        top: 0,
        zIndex: 9,
        width: '100%',
        content: "''",
        height: '100%',
        position: 'absolute',
        backdropFilter: 'blur(3px)',
        WebkitBackdropFilter: 'blur(3px)', // Fix on Mobile
        backgroundColor: alpha(theme.palette.primary.dark, 0.72)
    }
}));

const InfoStyle = styled('div')(({ theme }) => ({
    left: 0,
    right: 0,
    zIndex: 99,
    position: 'absolute',
    marginTop: theme.spacing(5),
    [theme.breakpoints.up('md')]: {
        right: 'auto',
        display: 'flex',
        alignItems: 'center',
        left: theme.spacing(3),
        bottom: theme.spacing(3)
    }
}));

const CoverImgStyle = styled('img')({
    zIndex: 8,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute'
});


const ProfileCover = ({ profile }) => {
    const [avatarSrc, setAvatarSrc] = useState(profile?.avatar || '/assets/images/default-avatar.png');

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setAvatarSrc(e.target.result); // Update avatar with uploaded image
            };
            reader.readAsDataURL(file);
        }
    };
    return (
        <RootStyle>
            <InfoStyle>
                <Box sx={{ position: 'relative', display: 'inline-block', mx: { md: 0, xs: "auto" }, width: "100%" }}>
                    <MyAvatar
                        src={avatarSrc}
                        alt="Avatar"
                        sx={{
                            mx: 'auto',
                            borderWidth: 2,
                            borderStyle: 'solid',
                            borderColor: 'common.white',
                            width: { xs: 80, md: 128 },
                            height: { xs: 80, md: 128 },
                            transition: 'opacity 0.3s ease',
                            position: 'relative',
                            zIndex: 10,
                            '&:hover': {
                                opacity: 0,
                            },
                        }}
                    />
                    <IconButton
                        component="label"
                        sx={{
                            position: 'absolute',
                            width: { xs: 80, md: 128 },
                            height: { xs: 80, md: 128 },
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            color: 'white',
                            opacity: 0,
                            transition: 'opacity 0.3s ease',
                            zIndex: 12,
                            '&:hover': {
                                opacity: 1,
                            },
                            '& .MuiSvgIcon-root': {
                                fontSize: 32,
                            },
                        }}
                    >
                        <CameraAlt />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            style={{ display: 'none' }}
                        />
                    </IconButton>
                </Box>
                <Box
                    sx={{
                        ml: { md: 3 },
                        mt: { xs: 1, md: 0 },
                        color: 'common.white',
                        textAlign: { xs: 'center', md: 'left' }
                    }}
                >
                    <Typography variant="h4">{profile?.name || ""}</Typography>
                    <Typography sx={{ opacity: 0.72 }}>{profile?.description ||
                        ""}</Typography>
                </Box>
            </InfoStyle>
            <CoverImgStyle src={profile?.cover || "/assets/images/covers/cover.webp"} alt="profile cover" />
        </RootStyle>
    )
}

export default ProfileCover