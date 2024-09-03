import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import { SOUnlinkReceipt } from '../config/ServiceOrderApi';
import { handleSOConnections } from '../config/ServiceOrderSlice';

const SOPaymentConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { soPaymentsConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;
  console.log({ singleServiceOrderObj });

  const RecText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const body = {
          service_order_id: id,
          branch_receipt_id: item?.branch_receipt_id,
          patient_id: singleServiceOrderObj?.patient_id,
          business_unit_id: buId,
        };
        dispatch(SOUnlinkReceipt(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleSOConnections({
                  check: 'unlink_so_receipt',
                  id: item?.branch_receipt_id,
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
            {soPaymentsConnections?.length > 0 &&
              soPaymentsConnections?.map((item) => {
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

export default SOPaymentConn;
