import React, { useState } from 'react';
import { t } from 'i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Grid, IconButton, ListItemIcon, ListItemText, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import MaterialRequestDetails from './MaterialRequestDetails';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDownItm from './DropDownItm';
import MuiChip from 'src/components/form/MuiChip';
import MaterialRequestPrint from './MaterialRequestPrint';
import { GetSingleMaterialRequest } from '../config/MaterialRequestApi';
import PrintIcon from '@mui/icons-material/Print';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import PrintComponent from 'src/components/ui/PrintComponent';

export const handleMtReqStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? (
        <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('Approved') : t(status)} />
      ) : (
        ''
      )}
    </>
  );
};
const AddUpdateMaterialRequest = ({ isViewOnly }) => {
  const { id } = useParams();
  const { userData } = useSelector((state) => state.AuthSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleMtReq } = useSelector((state) => state.MaterialRequestSlice);

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [printData, setPrintData] = useState(null);

  const handlePrint = () => {
    setOpenPrint(true);
    dispatch(GetSingleMaterialRequest(id || ''))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintData(data?.data);
        }
      });
  };

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <MaterialRequestDetails isViewOnly={isViewOnly} />,
    },
    // {
    //   Tab: <Tab label="Terms" value={1} />,
    //   // TabPanel: <Terms />,
    //   TabPanel: <>Coming Soon</>,
    // },
    // {
    //   Tab: <Tab label="More Info" value={2} />,
    //   // TabPanel: <MoreInfo />,
    //   TabPanel: <>Coming Soon</>,
    // },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  const createRFQ = () => {
    navigate("/buying/request-for-quotation/add", {
      state: {
        material_id: singleMtReq?.id
      }
    })
  }

  const createVendorQuotation = () => {
    navigate("/buying/vendor-quotations/add", {
      state: {
        material_id: singleMtReq?.id
      }
    })
  }

  const createPurchaseOrder = () => {
    navigate("/buying/purchase-orders/add", {
      state: {
        material_id: singleMtReq?.id
      }
    })
  }
  
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/material-request" />
            {id ? t(`Material Request - ${isViewOnly ? singleMtReq?.code : singleMtReq?.draft_number}`) : t('Add Material Request')}
            <Box sx={{ ml: 1 }}>{handleMtReqStatus(isViewOnly ? singleMtReq?.status : id ? 'Draft' : 'New')}</Box>
          </HeadTitle>
        </TitleWrapper>
        <DropDownItm />
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>

        {/* three dot dropdown */}
        {singleMtReq?.id && <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          {/* <MenuItem>Links</MenuItem> */}
          <MenuItem onClick={() => handlePrint()}>
            {/* <ListItemIcon>
              <PrintIcon fontSize="small" />
            </ListItemIcon> */}
            <ListItemText>{t('print')}</ListItemText>
          </MenuItem>
          {(singleMtReq?.status === "Pending" || singleMtReq?.status === "Partially Ordered") && (
            <>
            <MenuItem onClick={createRFQ}>
              <ListItemText>
                Create RFQ
              </ListItemText>
            </MenuItem>
            <MenuItem onClick={createVendorQuotation}>
              <ListItemText>
                Create Vendor Quotation
              </ListItemText>
            </MenuItem>
            <MenuItem onClick={createPurchaseOrder}>
              <ListItemText>
                Create Purchase Order
              </ListItemText>
            </MenuItem>
            </>
          )}
          {/* <MenuItem>Print</MenuItem> */}
        </DropDown>}
      </Box>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs.length > 0 &&
              tabs.map((v, i) => (
                <TabPanel value={valueTab} index={i}>
                  {v.TabPanel}
                </TabPanel>
              ))}
          </Grid>
        </Grid>
      </Box>

      {openPrint && printData && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={<MaterialRequestPrint printerName={userData?.name || ''} invoice={printData || null} />}
        />
      )}
    </>
  );
};

export default AddUpdateMaterialRequest;
