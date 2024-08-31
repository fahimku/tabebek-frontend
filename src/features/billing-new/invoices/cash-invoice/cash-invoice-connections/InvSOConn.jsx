import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';

const InvSOConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { invSOConnections } = useSelector((state) => state.CashInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  //   console.log({ invSOConnections });

  const InvText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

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

    var secString = `SO - ${item?.order_number || item?.draft_number || ''}`;

    return (
      <>
        <Box sx={connectionListStyle}>
          {/* <span>Service Order:</span> */}
          <Typography>{`${secString || ''}, Created at: ${item?.create_date ? moment(item?.create_date).format('lll') : ''} . `}</Typography>
          {/* <Typography className="unlinkStyle" onClick={() => setOpenDelete(true)}>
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
            {invSOConnections?.length > 0 &&
              invSOConnections?.map((item) => {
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

export default InvSOConn;
