import { Box, Divider, Typography } from '@mui/material';
import { patientImg, firstImg } from "src/constants/images.js"

const TopPatients = () => {

    // first:F65169 100 => The hex color **`#F65169`** converts to **RGB** as follows:

    // 🔹 ** RGB:** ** (246, 81, 105) **
    //second : F65169 80
    // thired F65169 50
    const patients = [
        { id: 1, name: 'Aarya Woods', appointments: 15 },
        { id: 2, name: 'Conor Herrera', appointments: 7 },
        { id: 3, name: 'Lola Koch', appointments: 12 },
    ];

    return (
        <Box sx={{ p: t => t.spacing(3, 2, 0, 2), bgcolor: t => t.palette.primary.lighter, display: "flex", flexDirection: "column", mt: 1 }} >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Typography variant='h6' sx={{ padding: t => t.spacing(0.5, 2) }} >
                    My Top patients
                </Typography>
                <Box component={"a"} sx={{ cursor: "pointer" }} >
                    <Typography variant='subtitle2' color="secondary">
                        View all
                    </Typography>
                </Box>
            </Box>
            <Divider variant='fullWidth' orientation='horizontal' />
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} >
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "300px", flexDirection: "column", mt: 2 }} >
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center", mb: 1 }} >
                        <Box sx={{ position: "relative", mb: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src={patientImg} style={{ objectFit: "cover" }} />
                            <img src={firstImg} style={{ position: "absolute", bottom: -8, right: 12 }} />
                        </Box>
                        <Typography variant="subtitle1">
                            Ahmed Abdrabou
                        </Typography>
                        <Typography variant="caption">
                            07 appointment
                        </Typography>
                    </Box>
                    <Box sx={{ width: "120px", height: "250px", background: "red", borderTopLeftRadius: 3, borderTopRightRadius: 3, display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <Typography variant="h4" color="white" >1</Typography>

                    </Box>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "300px", flexDirection: "column", mt: 2 }} >
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center", mb: 1 }} >
                        <Box sx={{ position: "relative", mb: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src={patientImg} style={{ objectFit: "cover" }} />
                            <img src={firstImg} style={{ position: "absolute", bottom: -8, right: 12 }} />
                        </Box>
                        <Typography variant="subtitle1">
                            Ahmed Abdrabou
                        </Typography>
                        <Typography variant="caption">
                            07 appointment
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center", mb: 1 }} >
                        <Box sx={{ position: "relative", mb: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src={patientImg} style={{ objectFit: "cover" }} />
                            <img src={firstImg} style={{ position: "absolute", bottom: -8, right: 12 }} />
                        </Box>
                        <Typography variant="subtitle1">
                            Ahmed Abdrabou
                        </Typography>
                        <Typography variant="caption">
                            07 appointment
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center", mb: 1 }} >
                        <Box sx={{ position: "relative", mb: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src={patientImg} style={{ objectFit: "cover" }} />
                            <img src={firstImg} style={{ position: "absolute", bottom: -8, right: 12 }} />
                        </Box>
                        <Typography variant="subtitle1">
                            Ahmed Abdrabou
                        </Typography>
                        <Typography variant="caption">
                            07 appointment
                        </Typography>
                    </Box>

                </Box>

            </Box>
        </Box>
    );
};

export default TopPatients;