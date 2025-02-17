import { Info } from '@mui/icons-material'
import { Box, IconButton, Typography } from '@mui/material'
import React from 'react'
import { HtmlTooltip } from 'src/services/shared/sharedStyle'

const TotalAppointment = ({ totalAppointments }) => {
  return (
      <Box sx={{ display: 'flex', alignItems: 'center',justifyContent:"flex-end", gap: 0.5 }}>
          <IconButton size="small" color="primary">
              <HtmlTooltip
                  title={
                      <Typography variant="caption" color="textSecondary">
                          Total Appointments: {totalAppointments}
                      </Typography>
                  }
              >
                  <Info fontSize="small" />
              </HtmlTooltip>
          </IconButton>
          <Box
              sx={{
                  borderRadius: 1,
                  p: (t) => t.spacing(0.5,2),
                  border: (t) => `1px solid ${t.palette.grey[300]}`,
                  fontSize: '12px',
              }}
          >
              {totalAppointments}
          </Box>
      </Box>
  )
}

export default TotalAppointment