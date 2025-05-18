import React, { useMemo, useState } from 'react';
import merge from 'lodash/merge';
import { Box, Card, CardHeader, Typography, FormControl, Select, MenuItem, IconButton } from '@mui/material';
import { Info } from '@mui/icons-material';
import ReactApexChart from 'react-apexcharts';
import styled from '@emotion/styled';

import { BaseOptionChart } from '../../charts';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

export default function AnalyticsAppointmentBySpeciality({ dataList }) {
  const [selectedFilter, setSelectedFilter] = useState('serviceType');

  // Always define chartData even if dataList is null or undefined
  const chartData = useMemo(() => {
    if (!dataList) {
      return {
        title: '',
        categories: [],
        series: [],
        colors: [],
        total: 0,
      };
    }

    const currentData =
      selectedFilter === 'serviceType'
        ? dataList?.appointment_by_service_type
        : selectedFilter === 'doctors'
          ? dataList?.appointment_by_doctor
          : dataList?.appointment_by_specialities;

    const categories = [];
    const seriesData = [];
    const colors = [];
    if (Array.isArray(currentData)) {
      currentData?.forEach((item) => {
        categories.push(item?.name);
        seriesData.push(item?.total_count);
        colors.push(item?.font_colour || '#00AB55');
      });
    }

    const titleMap = {
      serviceType: 'Appointments By Service Type',
      doctors: 'Appointments By Doctors',
      speciality: 'Appointments By Speciality',
    };

    return {
      title: titleMap[selectedFilter],
      categories,
      series: [{ name: 'Appointments', data: Array.isArray(seriesData) ? seriesData : [] }],
      colors,
      total: seriesData.reduce((sum, val) => sum + val, 0),
    };
  }, [selectedFilter, dataList]);

  const chartOptions = useMemo(() => {
    return merge({}, BaseOptionChart(), {
      chart: {
        type: 'bar',
        height: 400,
        toolbar: { show: false },
      },
      colors: chartData.colors,
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '45%',
          borderRadius: 4,
        },
      },
      dataLabels: {
        enabled: true,
        style: { fontSize: '12px', fontWeight: 600 },
      },
      xaxis: {
        categories: chartData.categories,
        labels: {
          rotate: -45,
          style: { fontSize: '12px' },
        },
      },
      tooltip: {
        fillSeriesColor: false,
        y: {
          formatter: (val) => fNumber(val),
        },
      },
    });
  }, [chartData]);

  // Now render check is safe because hooks already executed
  if (!dataList) {
    return (
      <Typography variant="body2" sx={{ p: 2 }}>
        Loading chart data...
      </Typography>
    );
  }

  return (
    <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
      <CardHeader
        title={
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">{chartData.title}</Typography>

            <Box display="flex" alignItems="center" gap={2}>
              <Box display="flex" alignItems="center" gap={1}>
                <HtmlTooltip
                  title={
                    <Typography variant="caption" color="textSecondary">
                      Total Appointments: {fNumber(chartData.total)}
                    </Typography>
                  }
                >
                  <IconButton size="small">
                    <Info fontSize="small" />
                  </IconButton>
                </HtmlTooltip>
                <Box
                  sx={{
                    px: 2,
                    py: 1,
                    border: '1px solid',
                    borderColor: 'grey.300',
                    borderRadius: 2,
                    fontSize: '12px',
                  }}
                >
                  {fNumber(chartData.total)}
                </Box>
              </Box>

              <FormControl variant="outlined" size="small">
                <Select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  sx={{ minWidth: 140 }}
                >
                  <MenuItem value="serviceType">Service Type</MenuItem>
                  <MenuItem value="doctors">Doctors</MenuItem>
                  <MenuItem value="speciality">Speciality</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        }
      />

      <ChartWrapperStyle>
        <ReactApexChart key={selectedFilter} type="bar" series={chartData.series} options={chartOptions} height={400} />
      </ChartWrapperStyle>
    </Card>
  );
}
