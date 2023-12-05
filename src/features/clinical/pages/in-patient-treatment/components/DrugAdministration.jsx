import React from 'react';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Box, Grid, TableCell, TableRow } from '@mui/material';
import { DateGrid } from '../../../../schedules/styles';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import { t } from 'i18next';

const DrugAdministration = () => {
  return (
    <>
      <Box sx={situationWarpper}>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#41FB04',
            }}
          />
          Due Dose
        </Box>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#EAF903',
            }}
          />
          Next Due Dose
        </Box>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#F70404',
            }}
          />
          Delay
        </Box>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#F1E3E3',
            }}
          />
          Administered
        </Box>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#F59DE6',
            }}
          />
          Not Administered
        </Box>
        <Box sx={DotWrapper}>
          <FiberManualRecordIcon
            sx={{
              fill: '#5C92BC',
            }}
          />
          Administration Excluded
        </Box>
      </Box>

      <Grid container spacing={2}>
        <DateGrid item xs={12} md={4}>
          <Box
            className="arrowWrapper"
            // onClick={() => handleNxtPevDate("previous")}
          >
            <MuiIcon statusImage={<ArrowBackIosNewIcon />} />
          </Box>
          <Box
            className="arrowWrapper"
            marginLeft={0.1}
            // onClick={() => handleNxtPevDate("next")}
          >
            <MuiIcon statusImage={<ArrowForwardIosIcon />} />
          </Box>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              //   value={aptFilters?.date}
              inputFormat="DD-MM-YYYY"
              //   onChange={(newValue) => handleCalendarDate(newValue)}
              renderInput={({ inputRef, inputProps, InputProps }) => (
                <Box className="dateBox">
                  <input size="small" ref={inputRef} {...inputProps} onKeyDown={(e) => e.preventDefault()} />
                  {InputProps?.endAdornment}
                </Box>
              )}
            />
          </LocalizationProvider>
          <Box
            className="arrowWrapper today"
            marginLeft
            // onClick={() => handleToday()}
          >
            Today
          </Box>
        </DateGrid>
        <Grid item xs={12}>
          {[1, 2, 3]?.length !== 0 ? (
            <MuiTable headlist={tableHead}>
              {[1, 2, 3]?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('record found')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default DrugAdministration;

const tableHead = ['Item Name', 'Order Date'];

const situationWarpper = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  marginBottom: '1rem',
};

const DotWrapper = {
  display: 'flex',
  alignItems: 'center',
  margin: '10px 0',
};
