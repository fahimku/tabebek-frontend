import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import CashInvoiceDetails from './CashInvoiceDetails';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import StatusChip from '../../invoice-table/StatusChip';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import CashInvoiceActions from './CashInvoiceActions';
import CashPayments from '../cash-payments';

const AddCashInvoice = () => {
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const [value, setValue] = useState(0);

  // useEffect(() => {
  //   dispatch(handleCashInvoiceStatus(false));
  // }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <CashInvoiceDetails />,
      isShow: true,
    },
    {
      label: 'Payments',
      TabPanel: (
         <CashPayments />
      ),
      isShow: true,
    },
    {
      label: 'Contact & Address',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Terms',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'More Info',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];
  return (
    <>
      <TitleWrapper>
        <GoBack to="/billing/invoices" />
        <HeadTitle>
          <Box marginRight={1}>{t(viewOnly ? 'View Cash Invoice' : id ? 'Update Cash Invoice' : 'Cash Invoice')}</Box>
          {id || viewOnly ? SOInvData?.id && <StatusChip row={SOInvData} /> : <MuiChip label="New" />}
        </HeadTitle>
        <Wrapper>
          <CashInvoiceActions />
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
    </>
  );
};

export default AddCashInvoice;
