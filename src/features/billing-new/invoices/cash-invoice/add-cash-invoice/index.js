import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CashInvoiceDetails from './CashInvoiceDetails';
import InvoiceTableAction from '../../invoice-table/InvoiceTableAction';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import StatusChip from '../../invoice-table/StatusChip';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';

const AddCashInvoice = () => {
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const [value, setValue] = useState(0);

  useEffect(() => {
    dispatch(handleCashInvoiceStatus(false));
  }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  //   const handleSOPayment = () => {
  //     navigate();
  //     navigate(`/receipts/service-order-payment`, {
  //       state: {
  //         id,
  //       },
  //     });
  //   };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <CashInvoiceDetails />,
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
        <GoBack to="/billings/1" />

        <HeadTitle>
          <Box marginRight={1}>{t(viewOnly ? 'View Cash Invoice' : id ? 'Update Cash Invoice' : 'Cash Invoice')}</Box>
          {id || viewOnly ? SOInvData?.id && <StatusChip row={SOInvData} /> : <MuiChip label="New" />}
        </HeadTitle>
        <Wrapper>
          {/* <IconButton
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
          </IconButton> */}
          {/* <MuiSubmitBtn
            text="new Payment"
            type="button"
            height="2rem"
            textSize="16px"
            onClick={() => handleSOPayment()}
          /> */}
          <InvoiceTableAction />
          {/* <IconButton>
            <MoreVertIcon />
          </IconButton> */}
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
