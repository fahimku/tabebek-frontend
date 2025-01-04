import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import MaterialRequestDetails from './MaterialRequestDetails';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDownItm from './DropDownItm';
import Terms from './Terms';
import MoreInfo from './MoreInfo';
import MuiChip from 'src/components/form/MuiChip';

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

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <MaterialRequestDetails isViewOnly={isViewOnly} />,
    },
    {
      Tab: <Tab label="Terms" value={1} />,
      // TabPanel: <Terms />,
      TabPanel: <></>,
    },
    {
      Tab: <Tab label="More Info" value={2} />,
      // TabPanel: <MoreInfo />,
      TabPanel: <></>,
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/material-request" />
            {id ? t('Update Material Request') : t('Add Material Request')}
            <Box sx={{ ml: 1 }}>{handleMtReqStatus(isViewOnly ? 'Approved' : id ? 'Draft' : 'New')}</Box>
          </HeadTitle>
        </TitleWrapper>
        <DropDownItm />
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>

        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem>Links</MenuItem>
          <MenuItem>New Material Request</MenuItem>
          <MenuItem>Print</MenuItem>
        </DropDown>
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
    </>
  );
};

export default AddUpdateMaterialRequest;
