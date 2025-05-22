import { Info } from '@mui/icons-material';
import { Box, IconButton, LinearProgress, Tooltip, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { pGenSettingFunc } from '../../../../schedules/add-update-appt/appt-details/ApptInValidPatientModal';

const PatientCompleteProfileRange = ({ row }) => {
  const [completeProfileRange, setCompleteProfileRange] = useState(100);
  const [missingFields, setMissingFields] = useState([]);
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  // Field mapping configuration

  useEffect(() => {
    if (row && patientRequiredFieldsSett) {
      const checks = pGenSettingFunc(patientRequiredFieldsSett, row);

      // Calculate missing fields
      const missing = checks.filter(({ exists }) => !exists).map(({ label }) => label);

      // Calculate completeness percentage
      const totalFields = checks.length;
      const filledFields = totalFields - missing.length;
      const completeness = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 100;

      setCompleteProfileRange(completeness);
      setMissingFields(missing);
    }
  }, [row, patientRequiredFieldsSett]);

  // Dynamic color changes
  const pColor = completeProfileRange <= 30 ? '#ff6f61' : completeProfileRange <= 80 ? '#1e88e5' : '#43a047';
  const sColor = completeProfileRange <= 60 ? '#555' : '#fff';

  return (
    <>
      {completeProfileRange < 100 && (
        <IconButton size="small">
          <Tooltip
            placement="bottom"
            title={
              missingFields.length > 0 ? (
                <Box sx={{ color: 'red' }}>
                  Missing required fields:
                  <br />
                  {missingFields.map((field, index) => (
                    <Box sx={{ ml: 1 }} key={index}>
                      - {field}
                      <br />
                    </Box>
                  ))}
                </Box>
              ) : (
                'Profile is complete'
              )
            }
          >
            <Info fontSize="small" sx={{ color: 'red' }} />
          </Tooltip>
        </IconButton>
      )}

      <Box sx={{ minWidth: '4rem', width: '3.5rem', position: 'relative', padding: '10px 0' }}>
        <LinearProgress
          variant="determinate"
          value={completeProfileRange}
          sx={{
            height: 16,
            borderRadius: 5,
            backgroundColor: '#fff',
            border: '1px solid #d4d4d4',
            '& .MuiLinearProgress-bar': {
              backgroundColor: pColor,
              transform: `translateX(-${100 - completeProfileRange}%)`,
              transition: 'width 0.5s ease-in-out',
            },
          }}
        />
        <Typography
          variant="body2"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            fontSize: '8px',
            transform: 'translate(-50%, -50%)',
            color: sColor,
            fontWeight: 'bold',
          }}
        >
          {completeProfileRange}%
        </Typography>
      </Box>
    </>
  );
};

export default PatientCompleteProfileRange;
