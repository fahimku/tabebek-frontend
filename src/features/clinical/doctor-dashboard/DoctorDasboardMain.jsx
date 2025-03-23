import { Box, Grid } from '@mui/material'
import React, { useEffect } from 'react'
import { boxWrapperDasboard } from 'src/services/shared/sharedStyle';
import LeftDashboardMain from "./LeftDasboardMain"
import RightDashboardMain from "./RightDasboardMain"
import { useDispatch } from 'react-redux';
import { getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { GetDoctorDashboardOverview } from './config/DoctorDashboardApi';
import { GetLogedinBusinessUnits } from './../../header/config/HeaderApi';
const DoctorDasboardMain = () => {
    const dispatch = useDispatch();

    const { userData } = useSelector(state => state.AuthSlice);
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice)
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

    console.log({ doctorDashboardViewList })


    useEffect(() => {
        dispatch(GetLogedinBusinessUnits(userData?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                const buId = data?.data[0]?.id;
                const body = {
                    filter_date: moment().format("DD-MM-YYYY") || "",
                    user_id: userData?.id || "",
                    business_unit_id: buId
                }
                dispatch(GetDoctorDashboardOverview(body));
            }
        })

    }, [])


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