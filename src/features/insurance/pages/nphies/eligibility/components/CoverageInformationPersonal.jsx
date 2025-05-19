import React from "react";
import { Grid, Box, Typography, Divider, Chip } from "@mui/material";
import { InfoRounded } from "@mui/icons-material";

const CoverageInformationPersonal = () => {
    const coverageData = [
        { label: "Coverage Type", value: "Premium Plan" },
        { label: "Coverage Relationship", value: "Self" },
        { label: "Coverage Class", value: "Gold" },
        { label: "Membership No", value: "M123456789" },
        { label: "Policy No", value: "POL987654" },
        { label: "Policy Holder Name", value: "John Doe" },
        { label: "Max Limit", value: "$5000 USD" },
        { label: "Deductible Rate", value: "20%" },
        { label: "Sponsor Number", value: "SPN112233" },
        { label: "Sponsor Name", value: "ABC Corporation" },
        { label: "Generic Medication Copayment", value: "10% Max $50 USD" },
        { label: "Brand Medication Copayment", value: "20% Max $100 USD" },
        { label: "Optical Medication Copayment", value: "15% Max $75 USD" },
    ];

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Header badge */}
            <Box
                sx={(t) => ({
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: t.palette.secondary.lighter,
                    borderRadius: 1,
                    p: 1.5,
                    width: "fit-content",
                    px: 2,
                    boxShadow: 1,
                })}
            >
                <InfoRounded sx={(t) => ({ color: t.palette.secondary.dark })} />
                <Typography variant="body2" color="secondary">
                    Coverage Response
                </Typography>
            </Box>

            {/* Data rows */}
            <Box>
                {coverageData.map((item, index) => (
                    <Box key={index} sx={{ mb: 2 }}>
                        <Grid container spacing={2} alignItems="center">
                            <Grid item xs={5}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: "primary.main",
                                        fontSize: 13,
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            </Grid>
                            <Grid item xs={7}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 500,
                                        color: "secondary.main",
                                        fontSize: 13,
                                    }}
                                >
                                    {item.value}
                                </Typography>
                            </Grid>
                        </Grid>
                        <Divider sx={{ mt: 1, mb: 1 }} />
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default CoverageInformationPersonal;
