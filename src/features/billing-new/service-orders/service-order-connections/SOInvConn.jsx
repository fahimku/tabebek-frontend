import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../../invoices/cash-invoice/config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';

const SOInvConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { soInvConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  //   console.log({ soInvConnections });

  const InvText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    const cDate = item?.create_date
      ? `Created at: ${item?.create_date ? moment(item?.create_date).format('lll') : ''}`
      : '';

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

    var secString = `INV - ${item?.order_number || item?.draft_number || ''}`;

    return (
      <>
        <Box sx={connectionListStyle}>
          {/* <span>Service Order:</span> */}
          <Typography>{`${secString || ''}, ${cDate} . `}</Typography>
          <Typography className="unlinkStyle" onClick={() => setOpenDelete(true)}>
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
            {soInvConnections?.length > 0 &&
              soInvConnections?.map((item) => {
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

export default SOInvConn;
