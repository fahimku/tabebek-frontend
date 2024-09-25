// material
import { Container, Grid, Stack } from '@mui/material';
// hooks
import useAuth from 'src/hooks/useAuth';
import useSettings from 'src/hooks/useSettings';
// components
import Page from 'src/components/Page';
import {
  AppWelcome,
  //   AppWidgets1,
  //   AppWidgets2,
  //   AppFeatured,
  //   AppNewInvoice,
  //   AppTopAuthors,
  //   AppTopRelated,
  //   AppAreaInstalled,
  //   AppTotalDownloads,
  //   AppTotalInstalled,
  //   AppCurrentDownload,
  //   AppTotalActiveUsers,
  //   AppTopInstalledCountries,
} from './components';
import { useSelector } from 'react-redux';

// ----------------------------------------------------------------------

export default function PatientGeneralApp() {
  const { themeStretch } = useSettings();
  const { patientData } = useSelector((s) => s.PatientAuthSlice);

  return (
    <Page title="Tabebek Patient | Dashboard">
      <Container maxWidth={themeStretch ? false : 'xl'}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <AppWelcome
              displayName={
                `${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}` ||
                '---'
              }
            />
          </Grid>

          {/* <Grid item xs={12} md={4}>
            <AppFeatured />
          </Grid>

          <Grid item xs={12} md={4}>
            <AppTotalActiveUsers />
          </Grid>

          <Grid item xs={12} md={4}>
            <AppTotalInstalled />
          </Grid>

          <Grid item xs={12} md={4}>
            <AppTotalDownloads />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppCurrentDownload />
          </Grid>

          <Grid item xs={12} md={6} lg={8}>
            <AppAreaInstalled />
          </Grid>

          <Grid item xs={12} lg={8}>
            <AppNewInvoice />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppTopRelated />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppTopInstalledCountries />
          </Grid> */}

          {/* <Grid item xs={12} md={6} lg={4}>
            <AppTopAuthors />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <Stack spacing={3}>
              <AppWidgets1 />
              <AppWidgets2 />
            </Stack>
          </Grid> */}
        </Grid>
      </Container>
    </Page>
  );
}
