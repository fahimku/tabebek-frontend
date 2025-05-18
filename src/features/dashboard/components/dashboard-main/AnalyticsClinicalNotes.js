import { merge } from 'lodash';
import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardHeader, Grid, useTheme, MenuItem, Select, FormControl, Box } from '@mui/material';
import { fNumber } from 'src/utils/formatNumber';
import { BaseOptionChart } from '../../charts';
import styled from '@emotion/styled';
import { formattedKeys } from 'src/utils/formateStrings';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(1, 2),
  '& .apexcharts-canvas svg': {
    height: 'auto !important',
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    padding: theme.spacing(4, 0),
    borderTop: `solid 1px ${theme.palette.divider}`,
    position: 'relative !important',
    justifyContent: 'center !important',
    [theme.breakpoints.up('lg')]: {
      position: 'absolute !important',
      right: 0,
      top: '0 !important',
      transform: 'translateY(0)',
      flexDirection: 'column',
      borderTop: 'none',
      padding: theme.spacing(0, 2),
    },
    [theme.breakpoints.down('lg')]: {
      position: 'relative !important',
      bottom: '16px !important',
      justifyContent: 'center !important',
      flexDirection: 'row',
      borderTop: `solid 1px ${theme.palette.divider}`,
      overflow: 'hidden !important',
      display: 'none',
      height: 48,
    },
  },
}));

export default function AnalyticsClinicalNotes({ dataList }) {
  const theme = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('clinicalNote');

  const sharedOptions = {
    chart: {
      parentHeightOffset: 0,
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      },
    },
    stroke: { colors: [theme.palette.background.paper] },
    legend: {
      fontSize: '14px',
      labels: { colors: theme.palette.text.primary },
      position: 'right',
      horizontalAlign: 'center',
      itemMargin: { horizontal: 10, vertical: 5 },
    },
    dataLabels: {
      enabled: true,
      style: { fontSize: '12px' },
    },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (val) => `${val}`,
        title: { formatter: () => '' },
      },
    },
  };

  const chartOptionsConfig = (colors, labels, data) =>
    merge(BaseOptionChart(), sharedOptions, {
      colors,
      labels,
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total',
                color: theme.palette.text.primary,
                fontSize: '18px',
                formatter: () => data.reduce((a, b) => a + b, 0),
              },
            },
          },
        },
      },
    });

  const CLINICAL_DATA = dataList?.appointments_by_clinical_notes
    ? Object.values(dataList?.appointments_by_clinical_notes || null).map(Number)
    : [];
  const BILL_TYPE_DATA = dataList?.appointments_by_bill_type
    ? Object.values(dataList?.appointments_by_bill_type || null)
    : [];
  var STATUS_DATA = [];
  var statusKeysArr = [];
  var statusClrsArr = [];
  dataList?.appointments_by_status?.length > 0
    ? dataList?.appointments_by_status?.map((i) => {
        STATUS_DATA.push(i?.total_count);
        statusKeysArr.push(i?.name);
        statusClrsArr.push(i?.colour);
      })
    : [];

  const clinicalNoteOptions = chartOptionsConfig(
    ['rgb(0, 171, 85)', 'rgb(45, 153, 255)'],
    formattedKeys(dataList?.appointments_by_clinical_notes),
    CLINICAL_DATA
  );

  const billTypeOptions = chartOptionsConfig(
    ['rgb(255, 99, 132)', 'rgb(54, 162, 235)', 'rgb(255, 205, 86)'],
    formattedKeys(dataList?.appointments_by_bill_type),
    BILL_TYPE_DATA
  );

  const statusTypeOptions = chartOptionsConfig(statusClrsArr, statusKeysArr, STATUS_DATA);

  const handleFilterChange = (event) => {
    setSelectedFilter(event.target.value);
  };

  return (
    <Grid item xs={12}>
      <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
        <CardHeader
          title={
            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
              <Box>
                Appointments By{' '}
                {selectedFilter === 'clinicalNote'
                  ? 'Clinical Notes'
                  : selectedFilter === 'billType'
                    ? 'Bill Type'
                    : 'Status'}
              </Box>
              <FormControl variant="outlined" size="small">
                <Select value={selectedFilter} onChange={handleFilterChange} sx={{ minWidth: 120 }}>
                  <MenuItem value="clinicalNote">Clinical Notes</MenuItem>
                  <MenuItem value="billType">Bill Type</MenuItem>
                  <MenuItem value="status">Status</MenuItem>
                </Select>
              </FormControl>
            </Box>
          }
        />
        <ChartWrapperStyle dir="ltr">
          {selectedFilter === 'clinicalNote' && (
            <ReactApexChart type="donut" series={CLINICAL_DATA} options={clinicalNoteOptions} height={380} />
          )}
          {selectedFilter === 'billType' && (
            <ReactApexChart type="donut" series={BILL_TYPE_DATA} options={billTypeOptions} height={380} />
          )}
          {selectedFilter === 'status' && (
            <ReactApexChart type="donut" series={STATUS_DATA} options={statusTypeOptions} height={380} />
          )}
        </ChartWrapperStyle>
      </Card>
    </Grid>
  );
}
