import React, { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { GetPaymentConnections, InvAdvanceUnlink, InvPaymentUnlink } from '../config/CashInvoiceApi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import MuiModal from 'src/components/ui/MuiModal';

const ulDot = (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        width: '4px',
        height: '4px',
        borderRadius: '50%',
        margin: '0 5px',
        backgroundColor: '#000',
      }}
    ></Box>
  );

const CashPayments = () => {
    const dispatch = useDispatch();
    const fetchRef = useRef(false);
    const {id}=useParams()
    const { paymentConnections,SOInvData } =  useSelector((state) => state.CashInvoiceSlice);
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buId = logedinBusinessunitList?.length>0&& logedinBusinessunitList[0]?.id

    useEffect(()=>{
        if (fetchRef.current) return;
        fetchRef.current = true;
        if(id){

            dispatch(GetPaymentConnections(id))
        }
    },[])

    const RecText = ({ item }) => {
        const [openDelete, setOpenDelete] = useState(false);
        const [isConfirm, setIsConfirm] = useState(false);
        useEffect(() => {
            if (isConfirm) {
              const body = {
          "invoice_id" : id,
          "branch_receipt_id":item?.branch_receipt_id,
          "patient_id":SOInvData?.patient_id,
          "business_unit_id":buId
              };
              dispatch(InvPaymentUnlink(body))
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
    
        return (
          <>
            <Box sx={boxStyle}>
              <span>Payment:</span>
              <Typography>{`REC-${item?.receipt_number || ''}, Amount: ${item?.paid_amount} .`}</Typography>
              <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
                Want to unlink?
              </Typography>
            </Box>
            <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
              <Typography align="center">Are you sure to UNLINK Payment?</Typography>
            </MuiModal>
          </>
        );
      };

  const AdvanceText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

  
    useEffect(() => {
        if (isConfirm) {
          const body = {
              "invoice_id": id,
              "settle_id": item?.settle_id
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

    var secString =''
    if (item?.from_section === 'Service Order Amount'||item?.from_section === 'Service Order Advance Amount') {
      secString = `SO - ${item?.connection?.service_order_information?.order_number}`;
    } else if (item?.from_section === 'Credit Note') {
      secString = `CREDIT - ${item?.connection?.credit_note_information?.credit_number}`;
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
        <Box sx={boxStyle}>
          <span>Advance Payment:</span>
          <Typography>{`${secString || ''}, Amount: ${item?.amount} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
            Want to unlink?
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
    <Grid container marginTop spacing={2}>
      <Grid item xs={12}>
    <List dense="dense" sx={transcListStyle}>
       
        
        {paymentConnections?.receipt_info?.length > 0 &&
            paymentConnections?.receipt_info?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<RecText item={item} />} />
                </ListItem>
              );
            })}
            {paymentConnections?.advance_use?.length > 0 &&
              paymentConnections?.advance_use?.map((item) => {
                return (
                  <ListItem>
                    {ulDot}
                    <ListItemText primary={<AdvanceText item={item} />} />
                  </ListItem>
                );
              })}
    </List>

      </Grid>
      </Grid>
    </>
  )
}

export default CashPayments
const transcListStyle = {
  '.css-30o9jv-MuiListItem-root': {
    paddingLeft: '0px',
    paddingBottom: '0px',
  },
};

const boxStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  span: {
    fontSize: '1rem',
    fontWeight: 'bold',
    marginRight: '5px',
  },
  a: {
    ':hover': {
      textDecoration: 'underline',
    },
  },
  '.unlinkStyle': {
    cursor: 'pointer',
    ':hover': {
      textDecoration: 'underline',
    },
  },
};
