import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvPaymentUnlink } from '../config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import { handleInvConnections } from '../config/CashInvoiceSlice';

const InvPaymentConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { invPaymentConnections, SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const RecText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const body = {
          invoice_id: id,
          branch_receipt_id: item?.id,
          patient_id: SOInvData?.patient_id,
          business_unit_id: buId,
        };
        dispatch(InvPaymentUnlink(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleInvConnections({
                  check: 'unlink_inv_receipt',
                  id: item?.id,
                })
              );
              setOpenDelete(false);
            }
            setIsConfirm(false);
          });
      }
    }, [isConfirm]);

    const handleUnLinkPayment = () => {
      setOpenDelete(true);
    };

    return (
      <>
        <Box sx={connectionListStyle}>
          {/* <span>Payment:</span> */}
          <Typography>{`REC-${item?.receipt_number || ''}, Amount: ${item?.paid_amount} .`}</Typography>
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
            {invPaymentConnections?.length > 0 &&
              invPaymentConnections?.map((item) => {
                return (
                  <ListItem paddingLeft="0" paddingBottom="0">
                    <UlDot />
                    <ListItemText primary={<RecText item={item} />} />
                  </ListItem>
                );
              })}
          </List>
        </Grid>
      </Grid>
    </>
  );
};

export default InvPaymentConn;
