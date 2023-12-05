import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import ActiveConsentForms from './components/active-consent-forms-list/ActiveConsentForms';
import ArchivedConsentForms from './components/archived-consent-forms-list/ArchivedConsentForms';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ConsentFormPdf from './utils/ConsentFormPdf';
import { useDispatch } from 'react-redux';
import { handleConsentJson } from './config/ConsentFormsSlice';

const ConsentFormsMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [value, setValue] = useState(0);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleNewTemplate = () => {
    // dispatch(
    //   handleTreatmentNoteObj({
    //     type: 'empty_obj',
    //   })
    // );
    dispatch(
      handleConsentJson({
        check: 'reset',
      })
    );
    navigate('/forms/add-update-consent-forms');
  };

  const handleOpenPreview = (selectedId, printtype) => {
    // const body = {
    //   invoiceid: selectedId,
    //   apiType: printtype === 'Insurance' ? 'print-performa-invoice' : 'generate-invoice-pdf',
    // };
    // dispatch(GenerateInvoicePdf(body))
    //   .unwrap()
    //   .then(({ data: { data } }) => {
    //     setPrintAbleInvoice(data);
    //   });
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/forms" />
            {t('Consent Forms ')}
          </HeadTitle>
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => handleNewTemplate()}
          />
          {/* <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
            <ConsentFormPdf invoice={printAbleInvoice} />
          </InvoiceToolbar> */}
        </TitleWrapper>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="Active " {...a11yProps(0)} />
            <Tab label="Archived " {...a11yProps(1)} />
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
          <ActiveConsentForms />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <ArchivedConsentForms />
        </TabPanel>
      </Box>
    </>
  );
};

export default ConsentFormsMain;
