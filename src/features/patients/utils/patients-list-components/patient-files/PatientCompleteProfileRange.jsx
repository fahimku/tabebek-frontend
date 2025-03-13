import { Info } from "@mui/icons-material";
import { Box, IconButton, LinearProgress, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"; // Import useSelector
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';

const PatientCompleteProfileRange = ({ row }) => {

    const dispatch = useDispatch();

    const [completeProfileRange, setCompleteProfileRange] = useState(0);
    const [missingFields, setMissingFields] = useState([]);

    // Get patientRequiredFieldsSett from Redux store
    const { patientRequiredFieldsSett } = useSelector(state => state.BusinessUnitProfileSlice);



    useEffect(() => {

        if (row) {
            // Basic required fields from row object
            let fieldMappings = {
                "First Name": row?.first_name,
                "Family Name": row?.family_name,
                "Title (Salutation)": row?.salutation,
                "ID (Iqama ID No)": row?.iqama_id_no,
                "Gender": row?.gender,
                "Date of Birth": row?.date_of_birth,
                "Phone Number": row?.phone,
                "Bill Type": row?.bill_type,
            };

            // Conditionally add 'Language' and 'Country' if required in settings
            if (patientRequiredFieldsSett?.language) {
                fieldMappings["Language"] = row?.language;
            }
            if (patientRequiredFieldsSett?.country) {
                fieldMappings["Country"] = row?.country;
            }

            // Identify missing fields
            const missing = Object.entries(fieldMappings)
                .filter(([_, value]) => !value) // Find empty fields
                .map(([field]) => field); // Extract field names

            // Calculate progress percentage
            const totalFields = Object.keys(fieldMappings).length;
            const filledFields = totalFields - missing.length;
            const completeness = Math.round((filledFields / totalFields) * 100);

            // Update state
            setCompleteProfileRange(completeness);
            setMissingFields(missing);
        }
    }, [row, patientRequiredFieldsSett]); // Recalculate if Redux state changes

    // Dynamic color changes based on completion percentage
    const pColor =
        completeProfileRange <= 30 ? "#ff6f61" : completeProfileRange <= 80 ? "#1e88e5" : "#43a047";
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
                                    The Missing fields are:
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

            <Box sx={{ minWidth: "4rem", width: "5rem", maxWidth: "5rem", position: "relative", padding: "10px 0" }}>
                {/* Linear Progress Bar */}
                <LinearProgress
                    variant="determinate"
                    value={completeProfileRange}
                    sx={{
                        height: 20,
                        borderRadius: 5,
                        backgroundColor: "#fff",
                        border: "1px solid #d4d4d4",
                        "& .MuiLinearProgress-bar": {
                            transform: completeProfileRange > 0
                                ? `translateX(-${100 - completeProfileRange}%) !important`
                                : 0,
                            backgroundColor: pColor,
                            transition: "width 0.5s ease-in-out",
                        },
                    }}
                />
                {/* Text Display */}
                <Tooltip
                    placement="bottom"
                    title={`This Patient File is ${completeProfileRange}% Completed`}
                >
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
                </Tooltip>
            </Box>
        </>
    );
};

export default PatientCompleteProfileRange;
