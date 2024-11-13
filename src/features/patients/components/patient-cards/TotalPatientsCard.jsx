import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
// material
import { Box, Card, Typography, useTheme, IconButton } from '@mui/material';
// utils
import { fNumber } from 'src/utils/formatNumber';

// ----------------------------------------------------------------------

export default function TotalPatientsCard() {
  const theme = useTheme();

  return (
    <Card sx={{ display: 'flex', alignItems: 'center', p: 3, cursor: 'pointer', minHeight: '7rem' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2">Total Patients</Typography>

        <Typography
          variant="h3"
          sx={{
            color: (t) => t.palette.primary.light,
          }}
        >
          {fNumber(45778)}
        </Typography>
      </Box>

      <IconButton disableRipple sx={pCardStyle}>
        <CalendarMonthIcon />
      </IconButton>
    </Card>
  );
}

const pCardStyle = {
  backgroundColor: (t) => t.palette.primary.light,
  color: (t) => t.palette.common.white,
  borderRadius: '5px',
  width: '3rem',
  height: '3rem',
};

// import { Box, Card, Typography, Stack } from '@mui/material';

// export default function NationalityWisePatientsCard() {
//   return (
//     <Card
//       sx={{
//         display: 'flex',
//         alignItems: 'center',
//         p: 3,
//         cursor: 'pointer',
//         minHeight: '10rem',
//         backgroundColor: '#005964',
//         color: '#fff',
//       }}
//     >
//       <Box sx={{ flexGrow: 1 }}>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.7 }}>
//           <Typography variant="subtitle2">Total Nationals</Typography>
//           <Typography variant="h5">{879}</Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}>
//             Saudi Patients
//           </Typography>
//           <Typography component="span" variant="p">
//             {100}
//           </Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}>
//             Non-Saudi Patients
//           </Typography>
//           <Typography component="span" variant="p">
//             {40}
//           </Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}></Typography>
//           <Typography component="span" variant="p"></Typography>
//         </Stack>
//       </Box>
//     </Card>
//   );
// }

// import { Box, Card, Typography, Stack } from '@mui/material';

// export default function TotalPatientsCard() {
//   return (
//     <Card
//       sx={{
//         display: 'flex',
//         alignItems: 'center',
//         p: 3,
//         cursor: 'pointer',
//         minHeight: '10rem',
//         backgroundColor: '#7A4F01',
//         color: '#fff',
//       }}
//     >
//       <Box sx={{ flexGrow: 1 }}>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.7 }}>
//           <Typography variant="subtitle2">Total Patients</Typography>
//           <Typography variant="h5">{879}</Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}>
//             Cash Patients
//           </Typography>
//           <Typography component="span" variant="p">
//             {100}
//           </Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}>
//             Credit Patients
//           </Typography>
//           <Typography component="span" variant="p">
//             {40}
//           </Typography>
//         </Stack>
//         <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 0.3 }}>
//           <Typography variant="p" fontSize={12}>
//             Insurance Patients
//           </Typography>
//           <Typography component="span" variant="p">
//             {40}
//           </Typography>
//         </Stack>
//       </Box>
//     </Card>
//   );
// }
