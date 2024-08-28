import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../../invoices/cash-invoice/config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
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
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    var cDate = item?.appointment_date ? `Created at: ${moment(item?.appointment_date).format('DD-MM-YYYY')}` : '';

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

    var secString = `APPT - ${item?.appointment_id}`;

    return (
      <>
        <Box sx={connectionListStyle}>
          <Typography>{`${secString || ''}, ${cDate} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
            {` Do you want to unlink ?`}
          </Typography>
        </Box>
        <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">Are you sure to UNLINK Payment?</Typography>
        </MuiModal>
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
