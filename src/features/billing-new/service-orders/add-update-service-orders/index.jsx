import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import ServiceOrderDetails from './service-order-details/ServiceOrderDetails';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import ServiceOrderTableAction from '../service-order-table/ServiceOrderTableAction';
import { useSelector } from 'react-redux';
import { handleStatus } from '../service-order-table';

const AddUpdateServiceOrder = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <ServiceOrderDetails />,
      isShow: true,
    },
    {
      label: 'Address & Contact',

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
    {
      label: 'Connections',

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];

  const soTitle = id
    ? `Update Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
    : viewOnly
      ? `Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
      : 'New Service Order';

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/0" />
        <HeadTitle>
          <Box marginRight={1}>{t(soTitle)}</Box>
          {handleStatus(id || viewOnly ? singleServiceOrderObj?.status : 'New')}
        </HeadTitle>
        <Wrapper>{singleServiceOrderObj?.id && <ServiceOrderTableAction {...{ singleServiceOrderObj }} />}</Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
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

export default AddUpdateServiceOrder;
