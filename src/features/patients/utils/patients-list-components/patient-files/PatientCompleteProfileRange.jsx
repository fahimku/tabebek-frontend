import { Info } from "@mui/icons-material";
import { Box, IconButton, LinearProgress, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const PatientCompleteProfileRange = ({ row }) => {
    const [completeProfileRange, setCompleteProfileRange] = useState(100);
    const [missingFields, setMissingFields] = useState([]);
    const { patientRequiredFieldsSett } = useSelector(state => state.BusinessUnitProfileSlice);
    console.log({ patientRequiredFieldsSett })
    // Field mapping configuration
    const fieldConfig = {
        nationality: { key: 'nationality', label: 'Nationality' },
        language: { key: 'language', label: 'Language' },
        first_name: { key: 'first_name', label: 'First Name' },
        middle_name: { key: 'middle_name', label: 'Middle Name' },
        family_name: { key: 'family_name', label: 'Family Name' },
        gender: { key: 'gender', label: 'Gender' },
        title: { key: 'salutation', label: 'Title (Salutation)' },
        date_of_birth: { key: 'date_of_birth', label: 'Date of Birth' },
        phone_number: { key: 'phone', label: 'Phone Number' },
        email: { key: 'email', label: 'Email' },
        marital_status: { key: 'marital_status', label: 'Marital Status' },
        location: { key: 'location', label: 'Location' },
        iqama_id_no: { key: 'iqama_id_no', label: 'ID (Iqama ID No)' },
        bill_type: { key: 'bill_type', label: 'Bill Type' }
    };

    useEffect(() => {
        if (row && patientRequiredFieldsSett) {
            // Get required fields that are set to true
            const requiredFields = Object.entries(patientRequiredFieldsSett)
                .filter(([_, isRequired]) => isRequired)
                .map(([fieldKey]) => fieldKey);

            // Check each required field's existence in row data
            const checks = requiredFields.map(fieldKey => {
                const config = fieldConfig[fieldKey];
                if (!config) return null; // Skip undefined configurations

                const value = row[config.key];
                return {
                    label: config.label,
                    exists: !!value // Convert to boolean
                };
            }).filter(Boolean);

            // Calculate missing fields
            const missing = checks
                .filter(({ exists }) => !exists)
                .map(({ label }) => label);

            // Calculate completeness percentage
            const totalFields = checks.length;
            const filledFields = totalFields - missing.length;
            const completeness = totalFields > 0
                ? Math.round((filledFields / totalFields) * 100)
                : 100;

            setCompleteProfileRange(completeness);
            setMissingFields(missing);
        }
    }, [row, patientRequiredFieldsSett]);

    // Dynamic color changes
    const pColor = completeProfileRange <= 30 ? "#ff6f61" :
        completeProfileRange <= 80 ? "#1e88e5" : "#43a047";
    const sColor = completeProfileRange <= 60 ? "#555" : "#fff";

    return (
        <>
            {completeProfileRange < 100 && (
                <IconButton size="small">
                    <Tooltip
                        placement="bottom"
                        title={
                            missingFields.length > 0 ? (
                                <Box sx={{ color: "red" }}>
                                    Missing required fields:
                                    <br />
                                    {missingFields.map((field, index) => (
                                        <Box sx={{ ml: 1 }} key={index}>
                                            - {field}
                                            <br />
                                        </Box>
                                    ))}
                                </Box>
                            ) : "Profile is complete"
                        }
                    >
                        <Info fontSize="small" sx={{ color: "red" }} />
                    </Tooltip>
                </IconButton>
            )}

            <Box sx={{ minWidth: "4rem", width: "5rem", position: "relative", padding: "10px 0" }}>
                <LinearProgress
                    variant="determinate"
                    value={completeProfileRange}
                    sx={{
                        height: 20,
                        borderRadius: 5,
                        backgroundColor: "#fff",
                        border: "1px solid #d4d4d4",
                        "& .MuiLinearProgress-bar": {
                            backgroundColor: pColor,
                            transform: `translateX(-${100 - completeProfileRange}%)`,
                            transition: "width 0.5s ease-in-out"
                        }
                    }}
                />
                <Typography
                    variant="body2"
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        fontSize: "11px",
                        transform: "translate(-50%, -50%)",
                        color: sColor,
                        fontWeight: "bold",
                    }}
                >
                    {completeProfileRange}%
                </Typography>
            </Box>
        </>
    );
};

export default PatientCompleteProfileRange;