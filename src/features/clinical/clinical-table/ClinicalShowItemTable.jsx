import { Box, Checkbox, Typography } from '@mui/material';
import React from 'react'
import MuiDialog from 'src/components/form/MuiDialog';

const ClinicalShowItemTable = ({ open, setOpen, isShowColumn, hideShowTableColumns }) => {
    return (
        <MuiDialog
            open={open}
            title="Manage Table Columns"
            close={() => {
                setOpen(!open);
            }}
            size="xs"
        >
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Appointment Pin</Typography>
                <Checkbox
                    size="small"
                    disabled
                    checked={!isShowColumn('appointmentPin')}
                    onChange={() => {
                        hideShowTableColumns('appointmentPin');
                    }}
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Appointment Date</Typography>
                <Checkbox
                    disabled
                    checked={!isShowColumn('appointmentDate')}
                    size="small"
                    onChange={() => {
                        hideShowTableColumns('appointmentDate');
                    }}
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Appointment Name</Typography>
                <Checkbox
                    disabled
                    checked={!isShowColumn('appointmentName')}
                    onChange={() => {
                        hideShowTableColumns('appointmentName');
                    }}
                    size="small"
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Patient Gender</Typography>
                <Checkbox
                    checked={!isShowColumn('patientGender')}
                    onChange={() => {
                        hideShowTableColumns('patientGender');
                    }}
                    size="small"
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Patient Age</Typography>
                <Checkbox
                    checked={!isShowColumn('patientAge')}
                    onChange={() => {
                        hideShowTableColumns('patientAge');
                    }}
                    size="small"
                />
            </Box>

            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Patient Service Type</Typography>
                <Checkbox
                    disabled
                    checked={!isShowColumn('patientServiceType')}
                    onChange={() => {
                        hideShowTableColumns('patientServiceType');
                    }}
                    size="small"
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Patient AppointmentTime</Typography>
                <Checkbox
                    size="small"
                    checked={!isShowColumn('patientAppointmentTime')}
                    onChange={() => {
                        hideShowTableColumns('patientAppointmentTime');
                    }}
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Patient Appointment Duration</Typography>
                <Checkbox
                    size="small"
                    checked={!isShowColumn('patientAppointmentDuration')}
                    onChange={() => {
                        hideShowTableColumns('patientAppointmentDuration');
                    }}
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Status</Typography>
                <Checkbox
                    disabled
                    size="small"
                    checked={!isShowColumn('status')}
                    onChange={() => {
                        hideShowTableColumns('status');
                    }}
                />
            </Box>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Visit Type</Typography>
                <Checkbox
                    size="small"
                    checked={!isShowColumn('visitType')}
                    onChange={() => {
                        hideShowTableColumns('visitType');
                    }}
                />
            </Box>
        </MuiDialog>
    )
}

export default ClinicalShowItemTable