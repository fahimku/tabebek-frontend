import React from 'react';
import { Box, Grid, Typography, Chip, Divider } from '@mui/material';
import { InfoRounded } from '@mui/icons-material';

const ResponsePayerPersonal = () => {
    const staticPayerData = [
        { label: 'Payer Name', value: 'Insurance Corp' },
        { label: 'Reference Number', value: 'REF123456' },
        {
            label: 'Status',
            value: (
                <Chip
                    label="ELIGIBLE"
                    size="small"
                    sx={(t) => ({
                        bgcolor: t.palette.primary.main,
                        color: 'white',
                        fontWeight: 500,
                        fontSize: 12,
                        px: 1.5,
                    })}
                />
            ),
        },
        { label: 'Request Date', value: '18-05-2025, 10:30 AM' },
        { label: 'Request Bundle ID', value: 'REQ-BUNDLE-001' },
        { label: 'Response Bundle ID', value: 'RESP-BUNDLE-XYZ' },
        {
            label: 'Outcome',
            value: (
                <Typography color="primary.main" fontSize={12}>
                    complete
                </Typography>
            ),
        },
        { label: 'Eligibility Description', value: 'Standard Eligibility Check' },
        { label: 'Eligibility Code', value: 'ELG-200' },
        { label: 'Expiry Date', value: '31-12-2025' },
        { label: 'Inception Date', value: '01-01-2024' },
        {
            label: 'Transferal',
            value: <Chip label="Yes" size="small" color="success" />,
        },
        {
            label: 'Emergency',
            value: <Chip label="No" size="small" color="error" />,
        },
        {
            label: 'New Born',
            value: <Chip label="No" size="small" color="error" />,
        },
        {
            label: 'Remark',
            value: (
                <Typography color="error.main" fontSize={12}>
                    Some error occurred
                </Typography>
            ),
        },
    ];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Header badge */}
            <Box
                sx={(t) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: t.palette.primary.lighter,
                    borderRadius: 1,
                    p: 1.5,
                    width: 'fit-content',
                    px: 2,
                    boxShadow: 1,
                })}
            >
                <InfoRounded sx={(t) => ({ color: t.palette.primary.dark })} />
                <Typography variant="body2" color="primary">
                    Payer Response
                </Typography>
            </Box>

            {/* Data rows */}
            <Box>
                {staticPayerData.map((item, index) => (
                    <Box key={index} sx={{ mb: 2 }}>
                        <Grid container alignItems="center">
                            <Grid item xs={5}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: 'primary.main',
                                        fontSize: 13,
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            </Grid>
                            <Grid item xs={7}>
                                {typeof item.value === 'string' || typeof item.value === 'number' ? (
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 500,
                                            color: 'secondary.main',
                                            fontSize: 13,
                                        }}
                                    >
                                        {item.value}
                                    </Typography>
                                ) : (
                                    item.value
                                )}
                            </Grid>
                        </Grid>
                        <Divider sx={{ mt: 1, mb: 1 }} />
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default ResponsePayerPersonal;
