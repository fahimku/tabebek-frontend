import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import { useTheme, alpha as hexAlpha } from '@mui/material/styles';
import { useEffect, useState } from 'react';
import { Chart, useChart, ChartLegends } from 'src/components/chart';

// ----------------------------------------------------------------------

function groupCountsByCategory(input) {
  const categoriesSet = new Set();
  const groupedData = {};

  input.forEach((item) => {
    const name = item.name;
    if (!name) return;

    categoriesSet.add(name);

    if (!groupedData[name]) {
      groupedData[name] = { male: 0, female: 0 };
    }

    if (item.male_count !== undefined) {
      groupedData[name].male += Number(item.male_count);
    }
    if (item.female_count !== undefined) {
      groupedData[name].female += Number(item.female_count);
    }
  });

  const categories = Array.from(categoriesSet);

  const male = [];
  const female = [];

  categories.forEach((name) => {
    const entry = groupedData[name];
    male.push(entry?.male || 0);
    female.push(entry?.female || 0);
  });

  return {
    categories,
    series: [
      { name: 'Male', data: male },
      { name: 'Female', data: female },
    ],
  };
}

export default function SpecialityWiseInvAndGenderDoc({ chartData }) {
  const theme = useTheme();
  const [c1, setC1] = useState([]);
  const [s1, setS1] = useState([]);

  const chartColors = [hexAlpha(theme.palette.primary.dark, 0.8), hexAlpha(theme.palette.warning.main, 0.8)];

  useEffect(() => {
    var arr1 = chartData?.speciality_gender_wise_doctor || [];
    // var arr2 = chartData?.speciality_wise_doctor || [];
    // var mainArr = [...arr1, ...arr2];
    const outPut = groupCountsByCategory(arr1);
    setC1(outPut?.categories);
    setS1(outPut?.series);
  }, []);

  const chartOptions = useChart({
    colors: chartColors,
    stroke: { width: 2, colors: ['transparent'] },
    xaxis: { categories: c1 },
    legend: { show: true },
    tooltip: { y: { formatter: (value) => `${value} count` } },
  });

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader title="Users By Speciality" />
      <Chart
        type="bar"
        series={s1}
        options={chartOptions}
        slotProps={{ loading: { p: 2.5 } }}
        sx={{
          pl: 1,
          py: 2.5,
          pr: 2.5,
          height: 364,
        }}
      />
      <Divider sx={{ borderStyle: 'dashed' }} />
      <ChartLegends
        labels={chartOptions?.labels}
        colors={chartOptions?.colors}
        sx={{ p: 3, justifyContent: 'center' }}
      />
    </Card>
  );
}
