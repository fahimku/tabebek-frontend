import { Grid, Stack } from "@mui/material"
import ProfileAbout from "./ProfileAbout"
import ProfileSocialInfo from "./ProfileSocialInfo"

const Profile = () => {
    return (
        <Grid container spacing={3} >
            <Grid item xs={12} md={4}>
                <Stack spacing={3}>
                    <ProfileAbout />
                    <ProfileSocialInfo />
                </Stack>
            </Grid>
        </Grid>
    )
}

export default Profile