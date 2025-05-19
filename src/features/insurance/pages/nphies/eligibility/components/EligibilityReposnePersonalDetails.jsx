import { MoreVert, Person } from '@mui/icons-material';
import { Grid, Box, Typography, Paper, IconButton } from '@mui/material';
import ResponseDetailsPersonal from './ResponseDetailsPersonal';
import ResponsePayerPersonal from './ResponsePayerPersonal';
import CoverageInformationPersonal from "./CoverageInformationPersonal"
import EligibilityresponseAction from "./EligibilityresponseAction"
const EligibilityReposnePersonalDetails = () => {
    

    return (
        <Box
            
            sx={{
                display: 'flex',
                flexDirection: 'column',
                border: 1,
                borderColor: 'primary.main',
                borderRadius: 2,
                marginTop:1,
                position: 'relative',
                flexGrow: 1,
                bgcolor: '#fff',
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent:"space-between",
                    gap: 2,
                    borderBottom: '1px solid #ddd',
                    p: 1,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person color="primary" size={16} />
                    <Typography variant="body1" color="secondary">
                        Provider Name
                    </Typography>
                </Box>
                <Box>
                 <EligibilityresponseAction />
                </Box>

            </Box>

            {/* Floating Icons */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    display: 'flex',
                    gap: 1,
                }}
            >
                {/* <FloatingPrintButton />
                <FloatingExportButton targetRef={componentRef} /> */}
            </Box>

            {/* Content */}
            <Grid container spacing={2} sx={{ p: 2, flexGrow: 1 }}>
                <Grid item xs={12} md={4} lg={3} sx={{ display: 'flex' }}>
                    <Box sx={{ width: '100%', height: '100%' }}>
                        <ResponseDetailsPersonal /> 
                    </Box>
                </Grid>

                <Grid item xs={12} md={8} lg={5} sx={{ display: 'flex' }}>
                    <Paper
                        variant="outlined"
                        sx={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 2,
                            p: 2,
                            overflow: 'auto',
                        }}
                    >
                        <ResponsePayerPersonal /> 
                    </Paper>
                </Grid>

                
                    <Grid item xs={12} md={6} lg={4} sx={{ display: 'flex' }}>
                        <Paper
                            variant="outlined"
                            sx={{
                                width: '100%',
                                height: '100%',
                                borderRadius: 2,
                                p: 2,
                                overflow: 'auto',
                            }}
                        >
                        <CoverageInformationPersonal />
                        </Paper>
                    </Grid>
                
            </Grid>
        </Box>
    );
};

export default EligibilityReposnePersonalDetails;
