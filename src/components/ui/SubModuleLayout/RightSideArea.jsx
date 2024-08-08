// RightArea.js
import React from 'react';
import { Box, Grid } from '@mui/material';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';

const RightArea = ({ children }) => <Box sx={reportTableWrapper}>{children}</Box>;

export default RightArea;
