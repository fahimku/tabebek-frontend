import React, { useState } from 'react';
import { Box, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { HeadTitle, TitleWrapper, Wrapper, tabBox } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../components/ui/DropDown';
import { ExportFile } from '../../../../services/shared/SharedApi';
import ImportModal from '../../../../components/ui/ImportModal';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import { TabPanel } from 'src/components/ui/TabPanel';
import InsuranceActiveTab from './insurance-active-table';
import GoBack from 'src/components/ui/GoBack';
import InsuranceArchivedTab from './insurance-archived-table';

const InsuranceMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { insuranceCompaniesList } = useSelector((state) => state.InsuranceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies, insurance_policies } = roleHasPermissionList;

  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: `${t('Active')}(${insuranceCompaniesList?.total_active_insuarnce_company || 0})`,
      TabPanel: <InsuranceActiveTab />,
      isShow: true,
    },
    {
      label: `${t('Archived')}(${insuranceCompaniesList?.total_archived_insuarnce_company || 0})`,
      TabPanel: <InsuranceArchivedTab />,
      isShow: true,
    },
  ];

  return (
    <>
      {/* <InsuraneBoard /> */}
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance-dashboard" />
          {t('Payers')}
        </HeadTitle>
        <Wrapper>
          {insurance_companies?.add && (
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => navigate('/insurance/create')}
            />
          )}
          <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="insurance">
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

      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="insurance" type="insurance" />}
      {menu1 && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
          {insurance_policies?.view && (
            <MenuItem onClick={() => navigate('/insurance/policy')}>{t('Policies')}</MenuItem>
          )}
          {/* <MenuItem onClick={() => setShow1(true)}>classes</MenuItem>
        <MenuItem onClick={() => setShow1(true)}>share</MenuItem> */}
          <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>
          <MenuItem onClick={() => dispatch(ExportFile('insurance'))}>Export</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default InsuranceMain;
