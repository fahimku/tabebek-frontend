import React, { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Stack } from '@mui/material';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import CashDraft from '../../billing-prints/invoice-print/CashDraft';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import CashPrint from 'src/features/billing/blocks/invoicesPrintFormates/CashPrint';
import { AppearDraftInv, ApproveInvPdf } from '../cash-invoice/config/CashInvoiceApi';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import { t } from 'i18next';
import Loading from 'src/components/Loading';

const CashInvPrintIcon = ({ isDraftPrint, isApprovePrint, id, from }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const [loading, setLoading] = useState(false);

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleDraftPreview = () => {
    setLoading(true);
    dispatch(AppearDraftInv(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const c_id = newObj?.patient_information?.country_id;
          const { newArr, footerObj } = cashItemsCalculation(newObj?.services, c_id);

          setTimeout(() => {
            setPrintAbleInvoice({
              ...newObj,
              services: newArr,
              fObj: footerObj,
            });
            setOpenPrint(true);
            setLoading(false);
          }, 1000); // 1 second delay
        } else {
          setLoading(false)
        }
      });
  };

  const handleApprovePreview = () => {
    setLoading(true);
    dispatch(ApproveInvPdf(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTimeout(() => {
            setPrintAbleInvoice(data?.data);
            setLoading(false);
            setOpenPrint(true);
          }, 1000); // 1 second delay
        } else {
          setLoading(false)
        }
      });
  };

  console.log({ printAbleInvoice })

  return (
    <>
      {isDraftPrint && (
        <>
          {from === 'list' ? (
            <MenuItem onClick={() => handleDraftPreview()}>
              <ListItemIcon>
                <LocalPrintshopTwoToneIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
            </MenuItem>
          ) : (
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleDraftPreview()}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
          )}
          {printAbleInvoice && openPrint && (
            <PrintComponent
              text={'Cash Draft Print'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintAbleInvoice(null);
              }}
              child={<CashDraft invoice={printAbleInvoice} printedName={userData?.name} />} // DONE : Change SAR TO SYMBOL
            />
          )}
        </>
      )}
      {isApprovePrint && (
        <>
          {from === 'list' ? (
            <MenuItem onClick={() => handleApprovePreview()}>
              <ListItemIcon>
                <LocalPrintshopTwoToneIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
            </MenuItem>
          ) : (
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleApprovePreview()}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
          )}
          {printAbleInvoice && openPrint && (
            <PrintComponent
              text={'Cash Approve Print'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintAbleInvoice(null);
              }}
              child={<CashPrint invoice={printAbleInvoice} printedName={userData?.name} />}
            />
          )}
        </>
      )}
    </>
  );
};

export default CashInvPrintIcon;
