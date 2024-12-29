import { Box, Grid } from '@mui/material'
import React from 'react'
import GeneralDocuments from 'src/components/ui/GeneralDocuments';
import { boxWrapper } from 'src/services/shared/sharedStyle'

const BussinessUnitAttachment = () => {
    const MemoDoc = React.memo(GeneralDocuments);
  return (
      <Box sx={boxWrapper}>
          <Grid container>
              <Grid item xs={12} md={7}>
                  <MemoDoc type="business_unit_document" />
              </Grid>
              <Grid item xs={12} md={5}></Grid>
          </Grid>
      </Box>
  )
}

export default BussinessUnitAttachment