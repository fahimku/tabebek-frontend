import { KeyboardArrowRight } from '@mui/icons-material'
import { Box, Divider, Typography } from '@mui/material'
import React from 'react'

const RecentAppointments = () => {
    const appointments = [
        { id: 1, date: '04', name: 'John Smith', service: 'General Checkup', patientId: '12965789', time: '09:00 AM' },
        { id: 2, date: '05', name: 'Sarah John', service: 'Dental Consult.', patientId: '14567891', time: '10:15 AM' },
        { id: 3, date: '06', name: 'Michl Brown', service: 'Eye Exam.', patientId: '28912345', time: '11:30 AM' },
        { id: 4, date: '07', name: 'Emily Davis', service: 'Physiotherapy', patientId: '15432198', time: '02:45 PM' },
    ];

    return (
        <Box sx={{ p: t => t.spacing(2, 3.5), display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }} >
                <Typography variant='h6'>
                    Recent Appointments
                </Typography>
                <Box component={"a"} sx={{ cursor: "pointer" }} >
                    <Typography variant='subtitle2' color="secondary">
                        See all
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }} >
                {appointments.map((appointment) => (
                    <RecentApptItem
                        key={appointment.id}
                        date={appointment.date}
                        name={appointment.name}
                        service={appointment.service}
                        patientId={appointment.patientId}
                        time={appointment.time}
                    />
                ))}
            </Box>
        </Box>
    )
}

const RecentApptItem = ({ date, name, service, patientId, time }) => {
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }} >
                    <Typography variant="h4">{date}</Typography>
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center" }} >
                        <Typography variant='h6' sx={{ color: t => t.palette.grey[600] }} >
                            {name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: t => t.palette.grey[600] }}>
                            {service}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center" }} >
                    <Typography variant='body1' sx={{ color: t => t.palette.grey[600], fontWeight: 500 }} >
                        Patient ID
                    </Typography>
                    <Typography variant="subtitle1" sx={{ color: "#1782B3" }}>
                        {patientId}
                    </Typography>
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

export default RecentAppointments