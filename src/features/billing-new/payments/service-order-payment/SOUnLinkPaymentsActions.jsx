import React, { useEffect, useState } from 'react'
import { IconButton, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { InvAdvanceUnlink } from '../../invoices/cash-invoice/config/CashInvoiceApi';

const SOUnLinkPaymentsActions = ({row}) => {
  const dispatch = useDispatch()
  const { patientAdvncPaymentList, singleSOPaymentObj } = useSelector((state) => state.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buId = logedinBusinessunitList?.length>0&& logedinBusinessunitList[0]?.id

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  console.log({row,singleSOPaymentObj})


  useEffect(() => {
    if (isConfirm) {
      
            const body = {
                "invoice_id": row?.id,
                "settle_id": row?.settle_id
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

  return (
    <>
    
    <IconButton
          onClick={() => {
            setOpenDelete(true);
          }}
        >
          <DeleteIcon />
        </IconButton>
        
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
        </>
  )
}

export default SOUnLinkPaymentsActions