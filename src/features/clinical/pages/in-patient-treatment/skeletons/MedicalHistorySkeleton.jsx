import * as React from 'react';
import Skeleton from '@mui/material/Skeleton';
import { Grid } from '@mui/material';

export default function MedicalHistorySkeleton() {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rectangular" height={100} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rectangular" height={100} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rectangular" height={100} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rectangular" height={100} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton variant="rectangular" height={100} />
        </Grid>
      </Grid>
    </>
  );
}
