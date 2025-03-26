import React from 'react';
import moment from 'moment';
import MuiDialog from 'src/components/form/MuiDialog';
import { Grid, List, ListItem } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { fTimeString } from 'src/utils/formatTime';

const ApptsBookedModal = ({ open, close, tableData }) => {
  return (
    <>
      <MuiDialog open={open} title="Slots not available:" size="xs">
        <Grid container>
          <Grid item xs={12}>
            <List sx={checkListStyle}>
              {tableData?.map((item, index) => {
                var date = moment(item?.break_date).format('DD-MM-YYYY');
                var sTime = fTimeString(item?.start_time);
                var eTime = fTimeString(item?.end_time);
                var tString = `${date}, ${sTime} - ${eTime}, Reason: ${item?.reason || 'Booked'}.`;
                return (
                  <ListItem key={index + 1}>
                    {'->'} {tString}
                  </ListItem>
                );
              })}
            </List>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <MuiSubmitBtn text="okay" height="30px" width="" onClick={() => close()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ApptsBookedModal;
const checkListStyle = {
  '& .MuiListItem-root': {
    paddingTop: '0',
    paddingLeft: '0',
    paddingRight: '0',
    color: 'red',
    fontWeight: 'bold',
  },
};
