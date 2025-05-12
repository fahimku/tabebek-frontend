import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const InvApptConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { invApptConnections } = useSelector((state) => state.CashInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  // console.log({ invApptConnections });

  const InvText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    var cDate = item?.appt_information?.appointment_date;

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

    useEffect(() => {
      if (isConfirm) {
        const body = {
          invoice_id: id,
          settle_id: item?.settle_id,
        };
        dispatch(InvAdvanceUnlink(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setOpenDelete(false);
            }
            setIsConfirm(false);
          });
      }
    }, [isConfirm]);

    const handleUnLinkPayment = () => {
      setOpenDelete(true);
    };

    var secString = `APPT - ${item?.appt_information?.appointment_id}`;

    return (
      <>
        <Box sx={connectionListStyle} className="styledLink" onClick={() => handleViewAppt()}>
          <Typography>{`${secString || ''}, Created at: ${cDate ? moment(cDate).format('DD-MM-YYYY') : ''} .`}</Typography>
          {/* <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
            {` Do you want to unlink ?`}
          </Typography> */}
        </Box>
        {/* <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">Are you sure to UNLINK Payment?</Typography>
        </MuiModal> */}
      </>
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <List dense="dense">
            {invApptConnections?.length > 0 &&
              invApptConnections?.map((item) => {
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

export default InvApptConn;
