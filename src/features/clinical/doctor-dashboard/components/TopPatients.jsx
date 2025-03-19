import { Box, Divider, Typography } from '@mui/material';
import { patientImg, firstImg } from "src/constants/images.js"

const TopPatients = () => {
    const patients = [
        { id: 1, name: 'Aarya Woods', appointments: 27 },
        { id: 2, name: 'Conor Herrera', appointments: 7 },
        { id: 3, name: 'Lola Koch', appointments: 12 },
    ];

    // Sort and add rankings
    const sortedPatients = [...patients]
        .sort((a, b) => b.appointments - a.appointments)
        .map((p, i) => ({ ...p, rank: i + 1 }));

    // Swap first and second positions
    const reorderedPatients = sortedPatients.length >= 2
        ? [sortedPatients[1], sortedPatients[0], ...sortedPatients.slice(2)]
        : sortedPatients;

    const topThreePatients = reorderedPatients.slice(0, 3);
    const totalAppt = patients.reduce((sum, p) => sum + p.appointments, 0);

    return (
        <Box sx={{ p: t => t.spacing(3, 2, 0, 2), bgcolor: t => t.palette.primary.lighter, display: "flex", flexDirection: "column", mt: 1 }}>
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
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "300px", width: "100%", mt: 2 }}>
                {topThreePatients?.map((item) => (
                    <TopPatientRating item={item} totalAppt={totalAppt} key={item.id} />
                ))}
            </Box>
        </Box>
    );
};

const TopPatientRating = ({ item, totalAppt }) => {
    const { appointments, name, rank } = item;
    const height = totalAppt > 0
        ? (appointments / totalAppt) * 150
        : 0;

    const opacity = rank === 1 ? 1 : rank === 2 ? 0.7 : 0.4;

    return (
        <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", width: "30%", height: "100%", flexDirection: "column" }}>
            <Box sx={{ display: "flex", flexDirection: "column", textAlign: "center", mb: 2 }} >
                <Box sx={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <img src={patientImg} style={{ objectFit: "cover" }} />
                    <img src={firstImg} style={{ position: "absolute", bottom: -8, right: 12 }} />
                </Box>
                <Typography variant="subtitle1">
                    {name}
                </Typography>
                <Typography variant="caption">
                    {appointments} appointment
                </Typography>
            </Box>
            <Box sx={{
                width: "100%", height: `${height}%`,
                background: `rgba(246, 81, 105, ${opacity})`,
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <Typography variant="h4" color="white">{rank}</Typography>
            </Box>
        </Box>
    );
};

export default TopPatients;