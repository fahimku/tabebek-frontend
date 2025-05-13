// import { Box } from '@mui/material';
// import React from 'react';
// import { useSelector } from 'react-redux';
// import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

// const DoctorApptClinicReportTableFooter = () => {
//   const { docApptClinicObj, docApptClinicSummaryList } = useSelector((state) => state.ReportsSlice);

//   console.log(docApptClinicSummaryList,"docApptClinicSummaryList");
  

//   return (
//     <>
//       <Box sx={calcWrapper}>
//         <Box className="calclbl">
//           <Box>Total Patient Count</Box>
//           <Box className="calcvalue">{docApptClinicObj?.patientCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Scheduled</Box>
//           <Box className="calcvalue">{docApptClinicObj?.schdlCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Confirmed</Box>
//           <Box className="calcvalue">{docApptClinicObj?.ConfirmCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Arrived</Box>
//           <Box className="calcvalue">{docApptClinicObj?.arrivCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Visited</Box>
//           <Box className="calcvalue">{docApptClinicObj?.visitCount || 0}</Box>
//         </Box>

//         <Box className="calclbl">
//           <Box>Total Attended</Box>
//           <Box className="calcvalue">{docApptClinicObj?.addedAttendanceCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Signatured</Box>
//           <Box className="calcvalue">{docApptClinicObj?.addedSignatured || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Rescheduled</Box>
//           <Box className="calcvalue">{docApptClinicObj?.addedRescheduleCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Absent</Box>
//           <Box className="calcvalue">{docApptClinicObj?.addedAbsentCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Walk in</Box>
//           <Box className="calcvalue">{docApptClinicObj?.walkinCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total No Show</Box>
//           <Box className="calcvalue">{docApptClinicObj?.noshowCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Cancelled</Box>
//           <Box className="calcvalue">{docApptClinicObj?.cancelCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>All Total</Box>
//           <Box className="calcvalue">{docApptClinicObj?.tatolCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Added Notes</Box>
//           <Box className="calcvalue">{docApptClinicObj?.addedNoteCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Missing Notes</Box>
//           <Box className="calcvalue">{docApptClinicObj?.missingNoteCount || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>{`Total Note Performance (%)`}</Box>
//           <Box
//             className="calcvalue"
//             sx={{
//               color: docApptClinicObj?.addedNotePerformancePercent < 50 ? 'red' : '',
//             }}
//           >
//             {`${docApptClinicObj?.addedNotePerformancePercent ? docApptClinicObj?.addedNotePerformancePercent : 0} %`}
//           </Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>{`Total Attended Performance (%)`}</Box>
//           <Box
//             className="calcvalue"
//             sx={{
//               color: docApptClinicObj?.addedAttendPerformancePercent < 70 ? 'red' : '',
//             }}
//           >
//             {`${
//               docApptClinicObj?.addedAttendPerformancePercent ? docApptClinicObj?.addedAttendPerformancePercent : 0
//             } %`}
//           </Box>
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default DoctorApptClinicReportTableFooter;


import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const DoctorApptClinicReportTableFooter = () => {
  const { docApptClinicSummaryList } = useSelector((state) => state.ReportsSlice);

  const summaryData = docApptClinicSummaryList?.data || [];
  const appointmentStatusList = docApptClinicSummaryList?.appointment_satus || [];

  // Calculate total for each dynamic appointment status
  const statusTotals = appointmentStatusList.map((status) => {
    const total = summaryData.reduce((acc, row) => acc + parseFloat(row?.[status.name] || 0), 0);
    return { name: status.name, total };
  });

  const totalPatients = summaryData.reduce((acc, row) => acc + (row?.patient_info?.length || 0), 0);
  const totalAppointments = summaryData.reduce((acc, row) => acc + parseFloat(row?.total_appointments || 0), 0);
  const totalAddedNotes = summaryData.reduce((acc, row) => acc + parseFloat(row?.added_note || 0), 0);
  // const totalMissingNotes = summaryData.reduce(
  //   (acc, row) => acc + ((row?.patient_info?.length * 2 || 0) - parseFloat(row?.added_note || 0)),
  //   0
  // );

  const totalMissingNotes = summaryData.reduce(
    (acc, row) => acc + parseFloat(row?.total_appointments || 0) - parseFloat(row?.added_note || 0),
    0
  );

  const notePerformance = summaryData.reduce(
    (acc, row) => acc + (parseFloat(row?.added_note) / (row?.patient_info?.length * 2)) * 100,
    0
  );

  const attendancePerformance = summaryData.reduce(
    (acc, row) => acc + (parseFloat(row?.signature_count) / parseFloat(row?.total_appointments)) * 100,
    0
  );

  // const notePerformance = totalPatients > 0 ? Math.round((totalAddedNotes / (totalPatients * 2)) * 100) : 0;

  // const totalAttendance = summaryData.reduce((acc, row) => acc + parseFloat(row?.attendance_count || 0), 0);
  // const attendancePerformance = totalAppointments > 0 ? Math.round((totalAttendance / totalAppointments) * 100) : 0;

  return (
    <Box sx={calcWrapper}>
      <Box className="calclbl">
        <Box>Total Patient Count</Box>
        <Box className="calcvalue">{totalPatients}</Box>
      </Box>

      {/* Dynamically generated appointment status totals */}
      {statusTotals.map((status) => (
        <Box className="calclbl" key={status.name}>
          <Box>Total {status.name}</Box>
          <Box className="calcvalue">{status.total}</Box>
        </Box>
      ))}

      <Box className="calclbl">
        <Box>All Total</Box>
        <Box className="calcvalue">{totalAppointments}</Box>
      </Box>

      <Box className="calclbl">
        <Box>Total Added Notes</Box>
        <Box className="calcvalue">{totalAddedNotes}</Box>
      </Box>

      <Box className="calclbl">
        <Box>Total Missing Notes</Box>
        <Box className="calcvalue">{totalMissingNotes}</Box>
      </Box>

      <Box className="calclbl">
        <Box>Total Note Performance (%)</Box>
        <Box className="calcvalue" sx={{ color: notePerformance < 50 ? 'red' : '' }}>
          {/* {`${notePerformance} %`} */}
          {`${notePerformance ? Math.round(notePerformance) : 0} %`}
        </Box>
      </Box>

      <Box className="calclbl">
        <Box>Total Attended Performance (%)</Box>
        <Box className="calcvalue" sx={{ color: attendancePerformance < 70 ? 'red' : '' }}>
          {/* {`${attendancePerformance} %`} */}
          {`${attendancePerformance ? Math.round(attendancePerformance) : 0} %`}
        </Box>
      </Box>
    </Box>
  );
};

export default DoctorApptClinicReportTableFooter;

