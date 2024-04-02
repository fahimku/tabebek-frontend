import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ServiceOrderDetails from './service-order-details/ServiceOrderDetails';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ServiceOrderTableAction from '../service-order-table/ServiceOrderTableAction';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';
import ServiceOrderStatus from './service-order-details/ServiceOrderStatus';
import { handleStatus } from '../service-order-table';

const AddUpdateServiceOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleServiceOrderObj } = useSelector((state) => state.ServiceOrderSlice);
  //   const { singleProduct } = useSelector((s) => s.InventoryProductsSlice);

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleEditServiceOrder = () => {
    navigate(`/update-service-order/${id}`, {
      state: {
        viewOnly: false,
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

  console.log(singleServiceOrderObj);
  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/0" />
        <HeadTitle>
          <Box marginRight={1}>
            {t(
              id
                ? `Update Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
                : viewOnly
                ? `Service Order - ${singleServiceOrderObj?.order_number || singleServiceOrderObj?.draft_number}`
                : 'New Service Order'
            )}
          </Box>
          {handleStatus(id || viewOnly ? singleServiceOrderObj?.status : 'New')}
        </HeadTitle>
        <Wrapper>{singleServiceOrderObj?.id && <ServiceOrderTableAction />}</Wrapper>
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

{
  /* <IconButton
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
          </IconButton> */
}
{
  /* <PermissionsGate access={!viewOnly}>
            <MuiSubmitBtn
              text="Edit"
              type="button"
              width="4.5rem"
              height="2rem"
              textSize="16px"
              onClick={() => handleEditServiceOrder()}
            />
          </PermissionsGate> */
}
