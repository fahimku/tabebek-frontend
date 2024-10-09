import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import PtCashInvoiceDetails from './PtCashInvoiceDetails';
import { useSelector } from 'react-redux';

import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { IconButton } from '@mui/material';
import PtInvoicePrint from '../print';
import PrintComponent from 'src/components/ui/PrintComponent';
import { PrintInvoice } from '../config/PatientInvoiceApi';

const ViewCashInvoice = () => {
  const { id } = useParams();

  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const dispatch = useDispatch();

  const [value, setValue] = useState(0);
  const [invoiceData, setInvoiceData] = useState(null);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <PtCashInvoiceDetails />,
      isShow: true,
    },
    // {
    //   label: t('contact_and_address'),
    //   TabPanel: (
    //     <Box sx={boxWrapper}>
    //       <>Coming Soon</>
    //     </Box>
    //   ),
    //   isShow: true,
    // },
    // {
    //   label: t('terms'),
    //   TabPanel: (
    //     <Box sx={boxWrapper}>
    //       <>Coming Soon</>
    //     </Box>
    //   ),
    //   isShow: true,
    // },
    // {
    //   label: t('more_info'),
    //   TabPanel: (
    //     <Box sx={boxWrapper}>
    //       <>Coming Soon</>
    //     </Box>
    //   ),
    //   isShow: true,
    // },
    // {
    //   label: t('connections'),
    //   TabPanel: <CashInvoiceConnections />,
    //   isShow: true,
    // },
    // {
    //   label: t('forms'),
    //   TabPanel: (
    //     <Box sx={boxWrapper}>
    //       <>Coming Soon</>
    //     </Box>
    //   ),
    //   isShow: true,
    // },
  ];
  const handleSinglePrint = () => {
    dispatch(PrintInvoice(id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setInvoiceData(data?.data);
        }
      });
  };
  return (
    <>
      <TitleWrapper>
        <GoBack to="/patient-portal/invoices" />
        <HeadTitle>
          <Box marginRight={1}>{t('cash_invoice')}</Box>
        </HeadTitle>
        <Wrapper>
          <IconButton onClick={handleSinglePrint}>
            <LocalPrintshopTwoToneIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="services & packages">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isShow ? 'block' : 'none',
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
      {invoiceData && (
        <PrintComponent
          text={t('print')}
          onPrintOpen={() => setInvoiceData(null)}
          child={
            <PtInvoicePrint
              invoice={invoiceData}
              printedName={`${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}`}
            />
          }
        />
      )}
    </>
  );
};

export default ViewCashInvoice;
