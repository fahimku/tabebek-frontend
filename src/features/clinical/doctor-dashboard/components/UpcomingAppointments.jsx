import { KeyboardArrowRight } from '@mui/icons-material'
import { Box, Divider, Stack, Typography } from '@mui/material'
import moment from 'moment'
import React from 'react'
import { useSelector } from 'react-redux'
import { patientImg } from "src/constants/images.js"

const UpcomingAppointments = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);
    const upcomingAppointment = doctorDashboardViewList?.upcoming_appointment;
    const appointments = [
        {
            id: 1,
            name: "Sarah Johnson",
            service: "Dental Checkup",
            time: "09:00 AM"
        },
        {
            id: 2,
            name: "Michael Brown",
            service: "Eye Examination",
            time: "10:30 AM"
        },
        {
            id: 3,
            name: "Emily Davis",
            service: "Physiotherapy",
            time: "02:15 PM"
        },
        {
            id: 4,
            name: "John Wilson",
            service: "Cardiology",
            time: "04:45 PM"
        }
    ];

    return (
        <Box sx={{ p: t => t.spacing(2, 3.5), display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }} >
                <Typography variant='h6'>
                    Upcoming Appointments
                </Typography>
                <Box component={"a"} sx={{ cursor: "pointer" }} >
                    <Typography variant='subtitle2' color="secondary">
                        See all
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }} >
                {upcomingAppointment?.length > 0 ? (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        {upcomingAppointment.map((appointment) => (
                            <UpcomingAppointment
                                key={appointment.id}
                                appointment={appointment}
                            />
                        ))}
                    </Box>
                ) : (
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: 200,
                        textAlign: 'center',
                        p: 3
                    }}>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                            No Upcomming appointments found. Upcoming appointments will appear here when scheduled.
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    )
}

const UpcomingAppointment = ({ appointment }) => {
    const patient_mrn = appointment?.patient_information?.patient_mrn;
    const patientName = `${appointment?.patient_information?.first_name || ''} ${appointment?.patient_information?.family_name || ""}`;
    const patient_id = appointment?.patient_information?.iqama_id_no;
    const time = moment(appointment?.start_time, "HH:mm").format("h:mm A");

    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }} >
                    <Typography variant="h6">{patient_mrn}</Typography>
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center" }} >
                        <Typography variant='subtitle2' sx={{ color: t => t.palette.grey[600] }} >
                            {patientName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: t => t.palette.grey[600] }}>
                            {patient_id}
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ display: "flex", textAlign: "center" }} >
                    <Typography variant='body1' sx={{ color: t => t.palette.grey[600], fontWeight: 500 }} >
                        {time}
                    </Typography>
                    <KeyboardArrowRight sx={{ color: t => t.palette.grey[600] }} />
                </Box>
            </Box>
            <Divider variant='fullWidth' orientation='horizontal' mt={1} mb={1} />
        </>
    )
}

export default UpcomingAppointments