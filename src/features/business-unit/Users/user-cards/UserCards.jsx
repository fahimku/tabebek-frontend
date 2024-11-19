import React from 'react';
import { MiniDashboardCard } from 'src/components/ui/MiniDashboardCard';
import { alpha, Grid, useTheme } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import NoAccountsIcon from '@mui/icons-material/NoAccounts';
import BoyIcon from '@mui/icons-material/Boy';
import GirlIcon from '@mui/icons-material/Girl';

const UserCards = () => {
  const theme = useTheme();
  const userCardList = [
    {
      title: 'All Users',
      bgColor: alpha(theme.palette.primary.main, 1.16),
      count: '101',
      icon: <PeopleIcon />,
    },
    {
      title: 'Active Users',
      bgColor: alpha(theme.palette.success.main, 1.16),
      count: '101',
      icon: <PeopleIcon />,
    },
    {
      title: 'InActive Users',
      bgColor: alpha(theme.palette.error.main, 1.16),
      count: '0',
      icon: <NoAccountsIcon />,
    },
    {
      title: 'Saudi Users',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: '51',
      icon: <PeopleIcon />,
    },
    {
      title: 'Non-Saudi Users',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: '50',
      icon: <PeopleIcon />,
    },
    {
      title: 'Male Users',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: '30',
      icon: <BoyIcon />,
    },
    {
      title: 'Female Users',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: '71',
      icon: <GirlIcon />,
    },
  ];
  return (
    <>
      <Grid container spacing={2}>
        {userCardList?.map((item) => {
          return (
            <Grid item xs={12} md={4} lg={2} xl={1.5}>
              <MiniDashboardCard item={item} />
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default UserCards;
