import { Box, Divider, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { secondImg, thirdImg, firstImg } from "src/constants/images.js"

const TopPatients = () => {
    // Transform API data into required format
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);
    const data = doctorDashboardViewList?.top_patient;
    const patients = data?.map(item => ({
        id: item.patient_id,
        name: `${item.patient_information.first_name} ${item.patient_information.family_name || ''}`.trim(),
        appointments: item.total_appointments,
    })) || [];

    // Sort and add rankings
    const sortedPatients = [...patients]
        .sort((a, b) => b.appointments - a.appointments)
        .map((p, i) => ({ ...p, rank: i + 1 }));

    // Swap first and second positions for visual layout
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
                {topThreePatients.length > 0 ? (
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "300px", width: "100%", mt: 2 }}>
                        {topThreePatients.map((item) => (
                            <TopPatientRating item={item} totalAppt={totalAppt} key={item.id} />
                        ))}
                    </Box>
                ) : (
                    <Box sx={{
                        height: 300,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        p: 3
                    }}>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                            No top patients data available. Your top patients will appear here once you have appointments.
                        </Typography>
                    </Box>
                )}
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
                    {/* <img src={patientImg} alt="patient" style={{ objectFit: "cover" }} /> */}
                    {rank === 1 && <img src={firstImg} alt="badge" />}
                    {rank === 2 && <img src={secondImg} alt="badge" />}
                    {rank === 3 && <img src={thirdImg} alt="badge" />}
                </Box>
                <Typography variant="subtitle2">
                    {name}
                </Typography>
                <Typography variant="caption">
                    {appointments} appointment{appointments !== 1 && 's'}
                </Typography>
            </Box>
            <Box sx={{
                width: "100%",
                height: `${height}%`,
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