import { Grid, Stack } from "@mui/material"
import InformationProfile from "./InformationProfile"
import EditProfile from "./EditProfile"

const Profile = () => {
    return (
        <Grid container spacing={3} >
            <InformationProfile />
            <EditProfile />
        </Grid>
    )
}

export default Profile