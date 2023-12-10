import { Box, IconButton, MenuItem } from '@mui/material';
import React, { useCallback } from 'react';
import { useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import SendToPatientConsentModal from './SendToPatientConsentModal';
import { GenerateInvoicePdf } from 'src/features/billing/config/BillingApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ConsentFormPdf from 'src/features/forms/pages/consent-forms-templates/utils/ConsentFormPdf';
import { useDispatch } from 'react-redux';

const AptConsentFormAction = ({ row }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const handleSndPatient = () => {
    setMenu(null);
    setShow(true);
  };

  const handlePdfPreview = useCallback((selectedId) => {
    const body = {
      invoiceid: selectedId,
      apiType: 'generate-invoice-pdf',
    };
    dispatch(GenerateInvoicePdf(body))
      .unwrap()
      .then(({ data: { data } }) => {
        setPrintAbleInvoice(data);
      });
  }, []);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {row?.status === 'Completed' && (
          <InvoiceToolbar handleOpen={() => handlePdfPreview(row?.id)}>
            <ConsentFormPdf invoice={printAbleInvoice} />
          </InvoiceToolbar>
        )}
        {row?.status === 'Pending' && (
          <IconButton onClick={(event) => setMenu(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        )}
        {menu && row?.status === 'Pending' && (
          <DropDown ddlist={[]} ddWidth="9rem" control={menu} setcontrol={setMenu}>
            {row?.status === 'Pending' && <MenuItem onClick={() => handleSndPatient()}>Send To Patient</MenuItem>}
            {/* <MenuItem>Archive</MenuItem> */}
          </DropDown>
        )}
      </Box>

      {show && <SendToPatientConsentModal open={show} close={() => setShow(false)} row={row} />}
    </>
  );
};

export default AptConsentFormAction;
