import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ServiceOrderDetails from './service-order-details/ServiceOrderDetails';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const AddUpdateServiceOrder = () => {
  const { id } = useParams();
  //   const { singleProduct } = useSelector((s) => s.InventoryProductsSlice);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleSOPayment = () => {
    navigate();
    navigate(`/receipts/service-order-payment`, {
      state: {
        id,
      },
    });
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <ServiceOrderDetails />,
      isShow: true,
    },
    {
      label: 'Address & Contact',
      TabPanel: <>Coming Soon</>,
      isShow: true,
    },
    {
      label: 'Terms',
      TabPanel: <>Coming Soon</>,
      isShow: true,
    },
    {
      label: 'More Info',
      TabPanel: <>Coming Soon</>,
      isShow: true,
    },
    {
      label: 'Connections',
      TabPanel: <>Coming Soon</>,
      isShow: true,
    },
  ];
  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/0" />
        <HeadTitle>{t(id ? 'Update Service Order' : 'New Service Order')}</HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
          >
            <ArrowBackIosNewIcon />
          </IconButton>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
          >
            <ArrowForwardIosIcon />
          </IconButton>
          <MuiSubmitBtn
            text="new Payment"
            type="button"
            height="2rem"
            textSize="16px"
            onClick={() => handleSOPayment()}
          />
          <IconButton
          // onClick={(e) => setMenu1(e.currentTarget)}
          >
            <MoreVertIcon />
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
    </>
  );
};

export default AddUpdateServiceOrder;
