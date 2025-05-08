import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const DoctorApptClinicReportTableFooter = () => {
  const { docApptClinicObj } = useSelector((state) => state.ReportsSlice);

  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Total Patient Count</Box>
          <Box className="calcvalue">{docApptClinicObj?.patientCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Scheduled</Box>
          <Box className="calcvalue">{docApptClinicObj?.schdlCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Confirmed</Box>
          <Box className="calcvalue">{docApptClinicObj?.ConfirmCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Arrived</Box>
          <Box className="calcvalue">{docApptClinicObj?.arrivCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Visited</Box>
          <Box className="calcvalue">{docApptClinicObj?.visitCount || 0}</Box>
        </Box>

        <Box className="calclbl">
          <Box>Total Attended</Box>
          <Box className="calcvalue">{docApptClinicObj?.addedAttendanceCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Signatured</Box>
          <Box className="calcvalue">{docApptClinicObj?.addedSignatured || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Rescheduled</Box>
          <Box className="calcvalue">{docApptClinicObj?.addedRescheduleCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Absent</Box>
          <Box className="calcvalue">{docApptClinicObj?.addedAbsentCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Walk in</Box>
          <Box className="calcvalue">{docApptClinicObj?.walkinCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total No Show</Box>
          <Box className="calcvalue">{docApptClinicObj?.noshowCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Cancelled</Box>
          <Box className="calcvalue">{docApptClinicObj?.cancelCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>All Total</Box>
          <Box className="calcvalue">{docApptClinicObj?.tatolCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Added Notes</Box>
          <Box className="calcvalue">{docApptClinicObj?.addedNoteCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Missing Notes</Box>
          <Box className="calcvalue">{docApptClinicObj?.missingNoteCount || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{`Total Note Performance (%)`}</Box>
          <Box
            className="calcvalue"
            sx={{
              color: docApptClinicObj?.addedNotePerformancePercent < 50 ? 'red' : '',
            }}
          >
            {`${docApptClinicObj?.addedNotePerformancePercent ? docApptClinicObj?.addedNotePerformancePercent : 0} %`}
          </Box>
        </Box>
        <Box className="calclbl">
          <Box>{`Total Attended Performance (%)`}</Box>
          <Box
            className="calcvalue"
            sx={{
              color: docApptClinicObj?.addedAttendPerformancePercent < 70 ? 'red' : '',
            }}
          >
            {`${
              docApptClinicObj?.addedAttendPerformancePercent ? docApptClinicObj?.addedAttendPerformancePercent : 0
            } %`}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DoctorApptClinicReportTableFooter;
