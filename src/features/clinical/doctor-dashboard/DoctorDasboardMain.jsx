import { Box, Grid } from '@mui/material'
import React from 'react'
import { boxWrapperDasboard } from 'src/services/shared/sharedStyle';
import LeftDashboardMain from "./LeftDasboardMain"
import RightDashboardMain from "./RightDasboardMain"
const DoctorDasboardMain = () => {
    return (
        <Box sx={boxWrapperDasboard} >
            <Grid container xs={12} >
                <Grid item xs={12} sm={12} md={8}>
                    <LeftDashboardMain />
                </Grid>
                <Grid item xs={12} sm={12} md={4}>
                    <RightDashboardMain />
                </Grid>
            </Grid>
        </Box>
    )
}

export default DoctorDasboardMain