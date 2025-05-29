import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import { useTheme, alpha as hexAlpha } from '@mui/material/styles';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart, ChartLegends } from 'src/components/chart';
import { Box, FormControl, MenuItem, Select } from '@mui/material';
import { useEffect, useState } from 'react';
import { formattedKeys } from 'src/utils/formateStrings';
import { useSelector } from 'react-redux';

// ----------------------------------------------------------------------

export default function PatientByGenderAndCountry({ chartData }) {
  const theme = useTheme();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { main_dashboard_patients_by_nationality, main_dashboard_patients_by_gender } = roleHasPermissionList;
  const selectArr = [
    {
      title: 'Bill Type',
      value: 'billType',
      isShow: main_dashboard_patients_by_nationality?.view,
    },
    {
      title: 'Nationality',
      value: 'nationality',
      isShow: main_dashboard_patients_by_nationality?.view,
    },
    {
      title: 'Gender',
      value: 'gender',
      isShow: main_dashboard_patients_by_gender?.view,
    },
  ];
  const [selectedFilter, setSelectedFilter] = useState(() => {
    const firstVisible = selectArr.find((item) => item.isShow);
    return firstVisible ? firstVisible.value : '';
  });

  const [c1, setC1] = useState([]);
  const [s1, setS1] = useState([]);

  const chartColors = [theme.palette.success.dark, theme.palette.warning.main];

  useEffect(() => {
    if (selectedFilter === 'nationality') {
      setC1(formattedKeys(chartData?.patient_by_nationality));
      setS1(chartData?.patient_by_nationality ? Object.values(chartData?.patient_by_nationality || null) : []);
    }
    if (selectedFilter === 'billType') {
      var s1 = [];
      var c1 = [];
      chartData?.patient_by_patient_type?.map((i) => {
        c1.push(i?.bill_type);
        s1.push(i?.patient_count);
      });
      setC1(c1);
      setS1(s1);
    }
    if (selectedFilter === 'gender') {
      setC1(formattedKeys(chartData?.patient_by_gender));
      setS1(chartData?.patient_by_gender ? Object.values(chartData?.patient_by_gender || null) : []);
    }
  }, [selectedFilter]);

  const handleFilterChange = (event) => {
    setSelectedFilter(event.target.value);
  };

  const chartOptions = useChart({
    chart: { sparkline: { enabled: true } },
    colors: chartColors,
    labels: c1,
    stroke: { width: 0 },
    tooltip: {
      y: {
        formatter: (value) => fNumber(value),
        title: { formatter: (seriesName) => `${seriesName}` },
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            value: { formatter: (value) => fNumber(value) },
            total: {
              formatter: (w) => {
                const sum = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                return fNumber(sum);
              },
            },
          },
        },
      },
    },
    ...(c1 || []),
  });

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader
        title={
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              Patients By
              {(selectedFilter === 'nationality' && 'Nationality') ||
                (selectedFilter === 'gender' && 'Gender') ||
                (selectedFilter === 'billType' && 'Bill Type')}
            </Box>
            <FormControl variant="outlined" size="small">
              <Select value={selectedFilter} onChange={handleFilterChange} sx={{ minWidth: 120 }}>
                {selectArr?.map((item) => {
                  return item?.isShow && <MenuItem value={item?.value}>{` ${item?.title}`}</MenuItem>;
                })}
              </Select>
            </FormControl>
          </Box>
        }
      />

      {selectedFilter === 'nationality' && (
        <Chart
          type="donut"
          series={s1}
          options={chartOptions}
          sx={{
            my: 5,
            mx: 'auto',
            width: { xs: 220, xl: 240 },
            height: { xs: 220, xl: 240 },
          }}
        />
      )}
      {selectedFilter === 'gender' && (
        <Chart
          type="donut"
          series={s1}
          options={chartOptions}
          sx={{
            my: 5,
            mx: 'auto',
            width: { xs: 220, xl: 240 },
            height: { xs: 220, xl: 240 },
          }}
        />
      )}
      {selectedFilter === 'billType' && (
        <Chart
          type="donut"
          series={s1}
          options={chartOptions}
          sx={{
            my: 5,
            mx: 'auto',
            width: { xs: 220, xl: 240 },
            height: { xs: 220, xl: 240 },
          }}
        />
      )}

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ChartLegends
        labels={chartOptions?.labels}
        colors={chartOptions?.colors}
        sx={{ p: 3, justifyContent: 'center' }}
      />
    </Card>
  );
}
