import React from 'react';
import { Box, Grid, Typography, Divider, Avatar, Paper } from '@mui/material';
import moment from 'moment';

const PatientInfoSection = ({ patient, title, image }) => {
    const patientName = `${patient?.patient_firstname || ''} ${patient?.patient_familyname || ''}`;
    const patientGender = patient?.gender || 'Unknown';
    const patientBirthDay = patient?.patient_dob || 'Unknown';
    const patientNationalID = patient?.patient_nationalid || 'Unknown';

    const patientAge =
        patientBirthDay && patientBirthDay !== 'Unknown'
            ? moment().diff(moment(patientBirthDay), 'years')
            : 'Unknown';

    return (
        <Box>
            {title && (
                <Grid container sx={{ mt: 3 }}>
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" textAlign="center">
                            {title}
                        </Typography>
                    </Grid>
                </Grid>
            )}

            <Grid container justifyContent="center" sx={{ textAlign: 'center', mb: 3 }}>
                <Grid item>
                    {image && (
                        <Avatar
                            alt="Patient"
                            src="/test-img.png"
                            title={patientName}
                            sx={{
                                width: 75,
                                height: 75,
                                border: t=> `3px solid ${t.palette.primary.main}`,
                            }}
                        />
                    )}
                    <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 2 }}>
                        {patientName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {patientAge !== 'Unknown'
                            ? `${patientAge} ${patientAge > 1 ? 'Years' : 'Year'}`
                            : 'Unknown'}{' '}
                        - {patientGender}
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <InfoRow label="Iqama No" value={patientNationalID} />
                    <InfoRow label="Birth Date" value={patientBirthDay} />
                    <InfoRow label="Marital Status" value="Unknown" />
                    <InfoRow label="Occupation" value="Unknown" />
                </Grid>
            </Grid>
        </Box>
    );
};

const InfoRow = ({ label, value }) => (
    <>
        <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
                <Typography variant="body2" fontWeight="bold" color="primary">
                    {label}
                </Typography>
            </Grid>
            <Grid item xs={6} sx={{ textAlign: 'right' }}>
                <Typography variant="body1" color="secondary">
                    {value}
                </Typography>
            </Grid>
        </Grid>
        <Divider sx={{ my: 1 }} />
    </>
);

const ResponseDetailsPersonal = () => {
    const patientData = {
        patient_firstname: 'John',
        patient_familyname: 'Doe',
        gender: 'Male', 
        patient_dob: '01-01-1990',
        patient_nationalid: '1234567890'
    };

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 500 }}>
                <PatientInfoSection patient={patientData} image />
            </Paper>
        </Box>
    );
};

export default ResponseDetailsPersonal;
