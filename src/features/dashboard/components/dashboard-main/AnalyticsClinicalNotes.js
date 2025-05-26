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

export default function AnalyticsClinicalNotes({ chartData }) {
  const theme = useTheme();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    main_dashboard_appointment_by_clinical_notes,
    main_dashboard_appointment_by_bill_type,
    main_dashboard_appointment_by_status,
  } = roleHasPermissionList;

  const selectArr = [
    {
      title: 'Clinical Notes',
      value: 'clinicalNote',
      isShow: main_dashboard_appointment_by_clinical_notes?.view,
    },
    {
      title: 'Bill Type',
      value: 'billType',
      isShow: main_dashboard_appointment_by_bill_type?.view,
    },
    {
      title: 'Status',
      value: 'status',
      isShow: main_dashboard_appointment_by_status?.view,
    },
  ];

  const [selectedFilter, setSelectedFilter] = useState(() => {
    const firstVisible = selectArr.find((item) => item?.isShow);
    return firstVisible ? firstVisible.value : '';
  });
  const [c1, setC1] = useState([]);
  const [s1, setS1] = useState([]);

  const chartColors = [theme.palette.success.dark, theme.palette.warning.main, hexAlpha(theme.palette.grey[500], 0.24)];

  useEffect(() => {
    if (selectedFilter === 'clinicalNote') {
      setC1(formattedKeys(chartData?.appointments_by_clinical_notes));
      setS1(
        chartData?.appointments_by_clinical_notes
          ? Object.values(chartData?.appointments_by_clinical_notes || null).map(Number)
          : []
      );
    } else if (selectedFilter === 'billType') {
      setC1(formattedKeys(chartData?.appointments_by_bill_type));
      setS1(chartData?.appointments_by_bill_type ? Object.values(chartData?.appointments_by_bill_type || null) : []);
    } else if (selectedFilter === 'status') {
      var STATUS_DATA = [];
      var statusKeysArr = [];
      var statusClrsArr = [];
      chartData?.appointments_by_status?.length > 0
        ? chartData?.appointments_by_status?.map((i) => {
            STATUS_DATA.push(i?.total_count);
            statusKeysArr.push(i?.name);
            statusClrsArr.push(i?.colour);
          })
        : [];
      setC1(statusKeysArr);
      setS1(STATUS_DATA);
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
  });

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader
        title={
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              Appointments By
              {selectedFilter === 'clinicalNote'
                ? ' Clinical Notes'
                : selectedFilter === 'billType'
                  ? ' Bill Type'
                  : ' Status'}
            </Box>
            <FormControl variant="outlined" size="small">
              <Select value={selectedFilter} onChange={handleFilterChange} sx={{ minWidth: 120 }}>
                {selectArr?.map((item) => {
                  return item?.isShow && <MenuItem value={item?.value}>{item?.title}</MenuItem>;
                })}
              </Select>
            </FormControl>
          </Box>
        }
      />
      {selectedFilter === 'clinicalNote' && (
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

      {selectedFilter === 'status' && (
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
