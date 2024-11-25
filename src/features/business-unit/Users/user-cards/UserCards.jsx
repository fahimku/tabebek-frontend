import React from 'react';
import { MiniDashboardCard } from 'src/components/ui/MiniDashboardCard';
import { alpha, Grid, useTheme } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import NoAccountsIcon from '@mui/icons-material/NoAccounts';
import BoyIcon from '@mui/icons-material/Boy';
import GirlIcon from '@mui/icons-material/Girl';
import { useSelector } from 'react-redux';

const UserCards = () => {
  const theme = useTheme();
  const { allusersList } = useSelector((state) => state.UsersSlice);
  const userCardList = [
    {
      title: 'All Users',
      bgColor: alpha(theme.palette.primary.main, 1.16),
      count: allusersList?.total_rows,
      icon: <PeopleIcon />,
    },
    {
      title: 'Male Users',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: allusersList?.total_male_users,
      icon: <BoyIcon />,
    },
    {
      title: 'Female Users',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: allusersList?.total_female_users,
      icon: <GirlIcon />,
    },
    {
      title: 'Saudi Users',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: allusersList?.total_saudi_users,
      icon: <PeopleIcon />,
    },
    {
      title: 'Non-Saudi Users',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: allusersList?.total_nonsaudi_users,
      icon: <PeopleIcon />,
    },
    {
      title: 'Active Users',
      bgColor: alpha(theme.palette.success.main, 1.16),
      count: allusersList?.total_active_users,
      icon: <PeopleIcon />,
    },
    {
      title: 'InActive Users',
      bgColor: alpha(theme.palette.error.main, 1.16),
      count: allusersList?.total_inactive_users,
      icon: <NoAccountsIcon />,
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
