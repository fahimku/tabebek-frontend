import React from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';

const SOApptConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { soApptConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  // console.log({ soApptConnections });

  const InvText = ({ item }) => {
    var secString = `APPT - ${item?.appointment_id}`;
    var cDate = item?.appointment_date ? `Created at: ${moment(item?.appointment_date).format('DD-MM-YYYY')}` : '';

    return (
      <>
        <Box sx={connectionListStyle}>
          <Typography>{`${secString || ''}, ${cDate} .`}</Typography>
        </Box>
      </>
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <List dense="dense">
            {soApptConnections?.length > 0 &&
              soApptConnections?.map((item) => {
                return (
                  <ListItem>
                    <UlDot />
                    <ListItemText primary={<InvText item={item} />} />
                  </ListItem>
                );
              })}
          </List>
        </Grid>
      </Grid>
    </>
  );
};

export default SOApptConn;

// <HtmlTooltip
// title={
//   <Typography variant="caption" color="inherit">
//     {t('Open appointment')}
//   </Typography>
// }
// >
// <Box className="styledLink" onClick={() => handleInvMove()}>
//   {`${secString || ''}, ${cDate} .`}
// </Box>
// </HtmlTooltip>
