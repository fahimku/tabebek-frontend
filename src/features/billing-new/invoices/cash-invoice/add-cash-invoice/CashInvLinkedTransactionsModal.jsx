import { Box, List, ListItem, ListItemText, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
// import { UnlinkTransferBalance } from '../config/InvoiceApi';
import MuiModal from 'src/components/ui/MuiModal';
// import { UnlinkInvOpeningBalance } from '../cash-invoice/config/CashInvoiceApi';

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

const CashInvLinkedTransactionsModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { invLinkedTrancObj, SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';
  const pMRN = SOInvData?.patient_information?.patient_mrn || '';
  const fName = SOInvData?.patient_information?.first_name || '';
  const mName = SOInvData?.patient_information?.middle_name || '';
  const lName = SOInvData?.patient_information?.family_name || '';
  const pName = `${pMRN} ${fName} ${mName} ${lName}`;

  const RecText = ({ item }) => {
    const handleRecMove = () => {
      //   dispatch(handlePaymentReset());

      if (item?.section === 'Service Order') {
        navigate(`/receipts/service-order-payment/${item?.brach_receipt_id}`, {
          state: {
            isView: true,
            section: item?.section,
            type: 'Receive',
          },
        });
      } else {
        navigate(`/receipts/simple-payment/${item?.branch_receipt_id}`, {
          state: {
            isView: true,
            section: item?.section,
            type: 'Receive',
            status: 'Approve',
          },
        });
      }
    };
    return (
      <Box sx={boxStyle}>
        <span>Payment:</span>
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              Unlink payment
            </Typography>
          }
        >
          <Box className="styledLink" onClick={() => handleRecMove()}>
            {`REC-${item?.receipt_number || ''}.`}
          </Box>
        </HtmlTooltip>
      </Box>
    );
  };

  const TransferBalanceText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const body = {
          id: item?.id,
          business_unit_id: buID,
          patient_id: SOInvData?.patient_id,
          patient_name: pName,
          section: 'Inovice',
          invoice_id: id,
        };
        // dispatch(UnlinkTransferBalance(body))
        //   .unwrap()
        //   .then(({ data }) => {
        //     if (data?.success) {
        //       setOpenDelete(false);
        //       close();
        //     }
        //     setIsConfirm(false);
        //   });
      }
    }, [isConfirm]);

    return (
      <>
        <Box sx={boxStyle}>
          <span>Payment:</span>
          <Typography>{`Amount: ${item?.amount} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => setOpenDelete(true)}>
            Want to unlink?
          </Typography>
        </Box>
        <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">Are you sure to UNLINK Payment?</Typography>
        </MuiModal>
      </>
    );
  };

  const OpeningBalanceText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const body = {
          id: item?.id,
          business_unit_id: buID,
          patient_id: SOInvData?.patient_id,
          patient_name: pName,
          section: 'Inovice',
          invoice_id: id,
          service_order_id: '',
        };
        // dispatch(UnlinkInvOpeningBalance(body))
        //   .unwrap()
        //   .then(({ data }) => {
        //     if (data?.success) {
        //       setOpenDelete(false);
        //       close();
        //     }
        //     setIsConfirm(false);
        //   });
      }
    }, [isConfirm]);

    return (
      <>
        <Box sx={boxStyle}>
          <span>Payment:</span>
          <Typography>{`Amount: ${item?.amount} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => setOpenDelete(true)}>
            Want to unlink?
          </Typography>
        </Box>
        <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">Are you sure to UNLINK Payment?</Typography>
        </MuiModal>
      </>
    );
  };

  const CreditNoteText = ({ item }) => {
    const handleCreditNoteMove = () => {
      //   dispatch(handlePaymentReset());

      navigate(`/credit-note/update-credit-note/${item?.id}`, {
        state: {
          isInvoiceCreditNote: false,
          isView: true,
          invId: item?.id,
        },
      });
    };
    return (
      <Box sx={boxStyle}>
        <span>Credit Note:</span>
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              Unlink Credit Note
            </Typography>
          }
        >
          <Box className="styledLink" onClick={() => handleCreditNoteMove()}>
            {`Credit Note - ${item?.credit_number || item?.invoice_number || ''}.`}
          </Box>
        </HtmlTooltip>
      </Box>
    );
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={t('linked transactions:')} size="xs" height="20rem">
        <List dense="dense" sx={transcListStyle}>
          {invLinkedTrancObj?.receipts?.length > 0 &&
            invLinkedTrancObj?.receipts?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<RecText item={item} />} />
                </ListItem>
              );
            })}
          {invLinkedTrancObj?.unsettel_payment?.length > 0 &&
            invLinkedTrancObj?.unsettel_payment?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<RecText item={item} />} />
                </ListItem>
              );
            })}
          {invLinkedTrancObj?.transfer_balance?.length > 0 &&
            invLinkedTrancObj?.transfer_balance?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<TransferBalanceText item={item} />} />
                </ListItem>
              );
            })}
          {invLinkedTrancObj?.opening_balance?.length > 0 &&
            invLinkedTrancObj?.opening_balance?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<OpeningBalanceText item={item} />} />
                </ListItem>
              );
            })}
          {invLinkedTrancObj?.credit_note?.length > 0 &&
            invLinkedTrancObj?.credit_note?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<CreditNoteText item={item} />} />
                </ListItem>
              );
            })}
        </List>
      </MuiDialog>
    </>
  );
};

export default CashInvLinkedTransactionsModal;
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
