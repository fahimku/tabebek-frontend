import { Box, List, ListItem, ListItemText, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
// import { handleCIAdvance, handleCashInvoiceStatus } from '../../invoices/cash-invoice/config/CashInvoiceSlice';
import { SOUnlinkAdvancePayment, SOUnlinkReceipt } from '../../config/ServiceOrderApi';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { useNavigate, useParams } from 'react-router-dom';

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

const SOLinkedTransactionsModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { soLinkedTrancObj } = useSelector((state) => state.ServiceOrderSlice);
  // console.log({ singleServiceOrderObj });

  const InvText = ({ item }) => {
    const handleInvMove = () => {
      //   dispatch(handleCIAdvance());
      //   dispatch(handleCashInvoiceStatus(false));
      navigate(`/billing/invoice/view-invoice/${item?.brach_invoice_id}`, {
        state: {
          isView: true,
        },
      });
    };
    return (
      <Box sx={boxStyle}>
        <span>{t('invoice')}:</span>
        <HtmlTooltip
          title={
            <Typography variant="caption" color="inherit">
              {t('cancel_invoice')}
            </Typography>
          }
        >
          <Box className="styledLink" onClick={() => handleInvMove()}>
            {`${t('inv')} - ${item?.invoice_number || ''}.`}
          </Box>
        </HtmlTooltip>
      </Box>
    );
  };

  const RecText = ({ item }) => {
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        const body = {
          service_order_id: id,
          branch_receipt_id: item?.branch_receipt_id,
          patient_id: singleServiceOrderObj?.patient_id,
          business_unit_id: singleServiceOrderObj?.business_unit_id,
        };
        dispatch(SOUnlinkReceipt(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setOpenDelete(false);
              close();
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
          <span>{t('Payment')}:</span>
          <Typography>{`${t('rec')} - ${item?.receipt_number || ''}, ${t('amount')}: ${item?.paid_amount} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
            {t('do_you_want_to_unlink')}
          </Typography>
        </Box>
        <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('are_you_sure_to_unlink_payment')}</Typography>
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
          service_order_id: id,
          advance_id: item?.advance_id,
          settle_id: item?.settle_id,
        };
        dispatch(SOUnlinkAdvancePayment(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setOpenDelete(false);
              close();
            }
            setIsConfirm(false);
          });
      }
    }, [isConfirm]);

    const handleUnLinkPayment = () => {
      setOpenDelete(true);
    };

    var secString = '';
    if (item?.from_section === 'Service Order Amount') {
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
          <span>{t('advance_amount')}:</span>
          <Typography>{`${secString || ''}, Amount: ${item?.amount} .`}</Typography>
          <Typography className="unlinkStyle" onClick={() => handleUnLinkPayment()}>
            {t('do_you_want_to_unlink')}
          </Typography>
        </Box>
        <MuiModal size="xs" text2="Unlink" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('are_you_sure_to_unlink_payment')}</Typography>
        </MuiModal>
      </>
    );
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={`${t('linked_transactions')}:`} size="sm" height="20rem">
        <List dense="dense" sx={transcListStyle}>
          {soLinkedTrancObj?.invoices?.length > 0 &&
            soLinkedTrancObj?.invoices?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<InvText item={item} />} />
                </ListItem>
              );
            })}
          {soLinkedTrancObj?.receipts?.length > 0 &&
            soLinkedTrancObj?.receipts?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<RecText item={item} />} />
                </ListItem>
              );
            })}
          {soLinkedTrancObj?.advance_use?.length > 0 &&
            soLinkedTrancObj?.advance_use?.map((item) => {
              return (
                <ListItem>
                  {ulDot}
                  <ListItemText primary={<AdvanceText item={item} />} />
                </ListItem>
              );
            })}
        </List>
      </MuiDialog>
    </>
  );
};

export default SOLinkedTransactionsModal;
const transcListStyle = {
  '.css-30o9jv-MuiListItem-root': {
    paddingLeft: '0px',
    paddingBottom: '0px',
  },
};

const boxStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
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
