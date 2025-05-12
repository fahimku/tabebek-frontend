import React from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const SOApptConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { soApptConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  // console.log({ soApptConnections });

  const InvText = ({ item }) => {
    const handleViewAppt = () => {
      dispatch(setApptModal(true));
      dispatch(handleAptFrom('apptList'));
      dispatch(
        handleCalSlot({
          check: 'event',
          sObj: {
            ...item,
            id: item?.appt_information?.id,
          },
        })
      );
    };
    var secString = `APPT - ${item?.appointment_id}`;
    var cDate = item?.appointment_date ? `Created at: ${moment(item?.appointment_date).format('DD-MM-YYYY')}` : '';

    return (
      <>
        <Box sx={connectionListStyle} className="styledLink" onClick={() => handleViewAppt()}>
          <Typography>{`${secString || ''}, ${cDate} .`}</Typography>
        </Box>
      </>
    );
  };

  // const TableApptType = ({ row }) => {
  //   const dispatch = useDispatch();
  //   const handleViewAppt = () => {
  //     dispatch(setApptModal(true));
  //     dispatch(handleAptFrom('apptList'));
  //     dispatch(
  //       handleCalSlot({
  //         check: 'event',
  //         sObj: row,
  //       })
  //     );
  //   };

  //   return (
  //     <Box
  //       sx={{
  //         display: 'flex',
  //         justifyContent: 'center',
  //         alignItems: 'center',
  //       }}
  //     >
  //       <Box className="styledLink" onClick={() => handleViewAppt()}>
  //         {row?.appointment_id}
  //       </Box>
  //       {/* <HtmlTooltip
  //         title={
  //           <Typography variant="caption" color="inherit">
  //             {row?.patient_information?.gender}
  //           </Typography>
  //         }
  //       >
  //         {row?.class_relation_id ? (
  //           row?.patient_information?.gender === 'Male' ? (
  //             <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
  //           ) : (
  //             <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
  //           )
  //         ) : row?.patient_information?.gender === 'Male' ? (
  //           <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
  //         ) : (
  //           <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
  //         )}
  //       </HtmlTooltip> */}
  //     </Box>
  //   );
  // };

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
