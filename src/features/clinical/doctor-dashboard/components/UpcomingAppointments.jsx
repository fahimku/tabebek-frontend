import { KeyboardArrowRight } from '@mui/icons-material'
import { Box, Divider, Stack, Typography } from '@mui/material'
import React from 'react'
import { patientImg } from "src/constants/images.js"

const UpcomingAppointments = () => {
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
                {appointments.map((appointment) => (
                    <UpcomingAppointment
                        key={appointment.id}
                        name={appointment.name}
                        service={appointment.service}
                        time={appointment.time}
                    />
                ))}
            </Box>
        </Box>
    )
}

const UpcomingAppointment = ({ name, service, time }) => {
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }} >
                    <img src={patientImg} alt="patient" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                    <Stack direction={"column"} textAlign={"center"}>
                        <Typography variant="subtitle1" sx={{ color: t => t.palette.grey[600] }} >
                            {name}
                        </Typography>
                        <Typography variant="body1" sx={{ color: t => t.palette.grey[600] }} >
                            {service}
                        </Typography>
                    </Stack>
                </Box>
                <Stack direction={"row"} alignItems={"center"} gap={1} >
                    <Typography variant="subtitle1" sx={{ color: t => t.palette.grey[600], fontWeight: 500 }} >
                        {time}
                    </Typography>
                    <KeyboardArrowRight sx={{ color: t => t.palette.grey[600] }} />
                </Stack>
            </Box>
            <Divider variant='fullWidth' orientation='horizontal' mt={1} mb={1} />
        </>
    )
}

export default UpcomingAppointments