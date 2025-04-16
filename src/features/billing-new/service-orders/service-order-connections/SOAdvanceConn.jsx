import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../../invoices/cash-invoice/config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';
import { connectionListStyle, UlDot } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { SOUnlinkAdvancePayment } from '../config/ServiceOrderApi';
import { handleSOConnections } from '../config/ServiceOrderSlice';

const SOAdvanceConn = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { soAdvanceConnections } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  //   console.log({ soAdvanceConnections });

  const AdvanceText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    const cDate = item?.connection?.create_date;

    useEffect(() => {
      if (isConfirm) {
        const body = {
          service_order_id: id,
          advance_id: item?.advance_id,
          settle_id: item?.settle_id,
        };
        dispatch(SOUnlinkAdvancePayment(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleSOConnections({
                  check: 'unlink_so_advance',
                  id: item?.settle_id,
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

    var secString = '';
    if (item?.from_section === 'Service Order Amount' || item?.from_section === 'Service Order Advance Amount') {
      secString = `SO - ${item?.connection?.service_order_information?.order_number}`;
    } else if (item?.from_section === 'Credit Note') {
      secString = `CREDIT - ${item?.connection?.credit_note_information?.invoice_number}`;
    } else if (item?.from_section === 'Unallocated Amount') {
      secString = `REC - ${item?.connection?.receipt_information?.receipt_number}`;
    } else if (item?.from_section === 'Transfer Balance') {
      const rValue = item?.connection?.transfer_balance_information[0];
      const pName = `${rValue?.patient_mrn || ''} - ${rValue?.first_name || ''} ${rValue?.middle_name || ''} ${rValue?.family_name || ''}`;
      secString = `Patient - ${pName}`;
    } else if (item?.from_section === 'Opening Balance') {
      secString = `REC - ${item?.connection?.opening_balance_information?.opening_balance_id}`;
    }

    return (
      <>
        <Box sx={connectionListStyle}>
          {/* <span>Advance Payment:</span> */}
          <Typography>{`${secString || ''}, Amount: ${item?.amount} Created at: ${cDate ? moment(cDate).format('lll') : ''} .`}</Typography>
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
            {soAdvanceConnections?.length > 0 &&
              soAdvanceConnections?.map((item) => {
                return (
                  <ListItem>
                    <UlDot />
                    <ListItemText primary={<AdvanceText item={item} />} />
                  </ListItem>
                );
              })}
          </List>
        </Grid>
      </Grid>
    </>
  );
};

export default SOAdvanceConn;
