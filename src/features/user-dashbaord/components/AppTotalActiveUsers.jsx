import ReactApexChart from 'react-apexcharts';
// material
import { Box, Card, Typography, Stack, alpha, useTheme, styled } from '@mui/material';
// utils

import { TrendingDown, TrendingUp } from '@mui/icons-material';
import { fNumber, fPercent } from 'src/utils/formatNumber';

// ----------------------------------------------------------------------

const IconWrapperStyle = styled('div')(({ theme }) => ({
    width: 24,
    height: 24,
    display: 'flex',
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.success.main,
    backgroundColor: alpha(theme.palette.success.main, 0.16)
}));

// ----------------------------------------------------------------------

const PERCENT = 2.6;
const TOTAL_USER = 18765;
const CHART_DATA = [{ data: [20, 41, 63, 33, 28, 35, 50, 46, 11, 26] }];

export default function AppTotalActiveUsers() {
    const theme = useTheme();

    const chartOptions = {
        colors: [theme.palette.primary.main],
        chart: { sparkline: { enabled: true } },
        plotOptions: { bar: { columnWidth: '68%', borderRadius: 2 } },
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        tooltip: {
            x: { show: false },
            y: {
                formatter: (seriesName) => fNumber(seriesName),
                title: {
                    formatter: () => ''
                }
            },
            marker: { show: false }
        }
    };

    return (
        <Card sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
            <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle2">Total Active Users</Typography>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2, mb: 1 }}>
                    <IconWrapperStyle
                        sx={{
                            ...(PERCENT < 0 && {
                                color: 'error.main',
                                bgcolor: alpha(theme.palette.error.main, 0.16)
                            })
                        }}
                    >
                        {PERCENT >= 0 ? <TrendingUp sx={{width:16 , height:16}} /> : <TrendingDown sx={{width:16 , height:16}} />}
                    </IconWrapperStyle>
                    <Typography component="span" variant="subtitle2">
                        {PERCENT > 0 && '+'}
                        {fPercent(PERCENT)}
                    </Typography>
                </Stack>

                <Typography variant="h3">{fNumber(TOTAL_USER)}</Typography>
            </Box>

            <ReactApexChart type="bar" series={CHART_DATA} options={chartOptions} width={60} height={36} />
        </Card>
    );
}
