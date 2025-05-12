import React, { useEffect } from 'react';
import { MiniDashboardCard } from 'src/components/ui/MiniDashboardCard';
import { alpha, Grid, useTheme } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import NoAccountsIcon from '@mui/icons-material/NoAccounts';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { GetPatientInformationSummary } from '../../config/PatientApi';

const PatientCards = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { patientInformationSummary } = useSelector((state) => state.PatientSlice);
  useEffect(() => {
    dispatch(GetPatientInformationSummary());
  }, []);
  const userCardList = [
    {
      title: 'All Patients',
      bgColor: alpha(theme.palette.primary.main, 1.16),
      count: patientInformationSummary?.total_patient_file,
      icon: <PeopleIcon />,
    },
    {
      title: 'Cash Patients',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: patientInformationSummary?.total_cash_patients,
      icon: <LocalAtmIcon />,
    },
    {
      title: 'Insurance Patients',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: patientInformationSummary?.total_insurance_patients,
      icon: <HealthAndSafetyIcon />,
    },
    {
      title: 'Credit Patients',
      bgColor: alpha(theme.palette.error.light, 1.16),
      count: patientInformationSummary?.total_credit_patients,
      icon: <CreditCardIcon />,
    },
    {
      title: 'Saudi Patients',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: patientInformationSummary?.total_saudi_patients,
      icon: <PeopleIcon />,
    },
    {
      title: 'Non-Saudi Patients',
      bgColor: alpha(theme.palette.warning.main, 1.16),
      count: patientInformationSummary?.total_nonsaudi_patients,
      icon: <PeopleIcon />,
    },
    {
      title: 'Active Patients',
      bgColor: alpha(theme.palette.success.main, 1.16),
      count: patientInformationSummary?.total_patient_file - patientInformationSummary?.inactive_patients,
      icon: <PeopleIcon />,
    },
    {
      title: 'InActive Patients',
      bgColor: alpha(theme.palette.error.main, 1.16),
      count: patientInformationSummary?.inactive_patients,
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

export default PatientCards;
