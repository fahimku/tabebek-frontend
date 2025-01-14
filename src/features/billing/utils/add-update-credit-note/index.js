import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
// import InvoiceTableAction from '../../invoice-table/InvoiceTableAction';
import CreditNoteDetails from './CreditNoteDetails';

const AddupdateCreditNote = () => { 
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;   

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <CreditNoteDetails />,
      isShow: true,
    },
    {
      label: 'Payments',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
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
        <HeadTitle>
          <GoBack to="/billing" />
          {id ? (viewOnly ? t('View Credit Note') : t('Update Credit Note')) : t('Create Credit Note')}
        </HeadTitle>
        <Wrapper>{/* <InvoiceTableAction /> */}</Wrapper>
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

export default AddupdateCreditNote;
