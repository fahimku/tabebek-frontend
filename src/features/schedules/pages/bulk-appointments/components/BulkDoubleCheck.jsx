import { Grid, List, ListItem } from '@mui/material';
import React from 'react';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

const BulkDoubleCheck = ({ open, close }) => {
  return (
    <>
      <DoubleCheckModal open={open} close={close}>
        <Grid item xs={12}>
          <List
            sx={{
              '& .MuiListItem-root': {
                paddingTop: '0',
                paddingLeft: '0',
                paddingRight: '0',
                color: 'red',
                fontWeight: 'bold',
              },
            }}
          >
            <ListItem>- Speciality</ListItem>
            <ListItem>- Specialist / Doctor Name</ListItem>
            <ListItem>- No. of Sessions</ListItem>
            <ListItem>- Days & Time</ListItem>
          </List>
        </Grid>
      </DoubleCheckModal>
    </>
  );
};

export default BulkDoubleCheck;
