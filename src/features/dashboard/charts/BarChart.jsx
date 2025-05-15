import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';

function BarChart({ chartData }) {
  return <Bar data={chartData} />;
}

export default BarChart;

// import React, { useMemo, useState } from 'react';
// import { Card, CardHeader, FormControl, Grid, MenuItem, Select, Typography, Box, IconButton } from '@mui/material';
// import ReactApexChart from 'react-apexcharts';
// import { merge } from 'lodash';
// import { Info } from '@mui/icons-material';
// import styled from '@emotion/styled';

// import { fNumber } from 'src/utils/formatNumber';
// import { BaseOptionChart } from '../../charts';
// import { HtmlTooltip } from 'src/services/shared/sharedStyle';

// const ChartWrapperStyle = styled('div')(({ theme }) => ({
//   position: 'relative',
//   height: '100%',
//   padding: theme.spacing(0, 2),
//   '& .apexcharts-canvas svg': {
//     height: 'auto !important',
//     overflow: 'visible',
//   },
//   '& .apexcharts-legend': {
//     padding: theme.spacing(4, 0),
//     borderTop: `solid 1px ${theme.palette.divider}`,
//     position: 'relative !important',
//     justifyContent: 'center !important',
//     bottom: '16px !important',
//     height: 48,
//   },
// }));

// const filterMap = {
//   serviceType: {
//     label: 'Service Type',
//     dataKey: 'appointment_by_service_type',
//   },
//   doctors: {
//     label: 'Doctors',
//     dataKey: 'appointment_by_doctor',
//   },
//   speciality: {
//     label: 'Speciality',
//     dataKey: 'appointment_by_specialities',
//   },
// };

// export default function AnalyticsAppointmentBySpeciality({ dataList }) {
//   const [selectedFilter, setSelectedFilter] = useState('serviceType');

//   const chartData = useMemo(() => {
//     const selected = filterMap[selectedFilter];
//     const chartSource = dataList?.[selected.dataKey] || [];

//     const categories = [];
//     const data = [];
//     const colors = [];

//     chartSource.forEach((item) => {
//       categories.push(item?.name);
//       data.push(item?.total_count);
//       colors.push(item?.font_colour);
//     });

//     return {
//       title: `Appointments By ${selected.label}`,
//       series: [{ data }],
//       categories,
//       colors,
//       total: data.reduce((sum, val) => sum + val, 0),
//     };
//   }, [dataList, selectedFilter]);

//   const chartOptions = useMemo(() => {
//     return merge({}, BaseOptionChart(), {
//       colors: chartData.colors,
//       chart: {
//         type: 'bar',
//         animations: {
//           enabled: true,
//           easing: 'easeinout',
//           speed: 800,
//         },
//       },
//       stroke: { colors: ['transparent'] },
//       legend: {
//         position: 'bottom',
//         horizontalAlign: 'center',
//         fontSize: '14px',
//         labels: { colors: 'text.primary' },
//         itemMargin: { horizontal: 10, vertical: 5 },
//       },
//       dataLabels: {
//         enabled: true,
//         style: { fontSize: '12px' },
//         dropShadow: { enabled: false },
//       },
//       tooltip: {
//         fillSeriesColor: false,
//         y: {
//           formatter: (val) => fNumber(val),
//           title: { formatter: () => '' },
//         },
//       },
//       plotOptions: {
//         bar: {
//           horizontal: true,
//           barHeight: '60%',
//           borderRadius: 2,
//         },
//       },
//       xaxis: {
//         categories: chartData.categories,
//         labels: {
//           style: {
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//         },
//       },
//     });
//   }, [chartData]);

//   return (
//     <Grid item xs={12}>
//       <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
//         <CardHeader
//           title={
//             <Box display="flex" justifyContent="space-between" alignItems="center">
//               <Typography variant="h6">{chartData.title}</Typography>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                 <IconButton size="small" color="primary">
//                   <HtmlTooltip
//                     title={
//                       <Typography variant="caption" color="textSecondary">
//                         Total Appointments: {fNumber(chartData.total)}
//                       </Typography>
//                     }
//                   >
//                     <Info fontSize="small" />
//                   </HtmlTooltip>
//                 </IconButton>
//                 <Box
//                   sx={{
//                     borderRadius: 2,
//                     p: 1,
//                     border: (t) => `1px solid ${t.palette.grey[100]}`,
//                     fontSize: '12px',
//                   }}
//                 >
//                   {fNumber(chartData.total)}
//                 </Box>
//                 <FormControl variant="outlined" size="small">
//                   <Select
//                     value={selectedFilter}
//                     onChange={(e) => setSelectedFilter(e.target.value)}
//                     sx={{ minWidth: 120 }}
//                   >
//                     {Object.entries(filterMap).map(([key, val]) => (
//                       <MenuItem key={key} value={key}>
//                         {val.label}
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>
//               </Box>
//             </Box>
//           }
//         />
//         <ChartWrapperStyle dir="ltr">
//           <ReactApexChart
//             key={selectedFilter}
//             type="line"
//             height={400}
//             series={chartData.series}
//             options={chartOptions}
//           />
//         </ChartWrapperStyle>
//       </Card>
//     </Grid>
//   );
// }
