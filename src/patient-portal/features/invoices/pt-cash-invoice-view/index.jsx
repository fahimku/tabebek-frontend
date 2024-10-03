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
import StatusChip from 'src/features/billing-new/invoices/invoice-table/StatusChip';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
// import CashInvoiceActions from './CashInvoiceActions';
// import CashInvoiceConnections from '../cash-invoice-connections';

const ViewCashInvoice = () => {
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const [value, setValue] = useState(0);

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
  return (
    <>
      <TitleWrapper>
        <GoBack to="/patient-portal/invoices" />
        <HeadTitle>
          <Box marginRight={1}>{t(viewOnly ? t('cash_invoice') : id ? t('cash_invoice') : t('cash_invoice'))}</Box>
          {/* {id || viewOnly ? SOInvData?.id && <StatusChip row={SOInvData} /> : <MuiChip label={t('new')} />} */}
        </HeadTitle>
        <Wrapper>{/* <CashInvoiceActions setValue={setValue} /> */}</Wrapper>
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
    </>
  );
};

export default ViewCashInvoice;
