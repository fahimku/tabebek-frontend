import React, { useState } from 'react';
import { Box, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../components/ui/DropDown';
import { ExportFile } from '../../../../services/shared/SharedApi';
import ImportModal from '../../../../components/ui/ImportModal';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import { TabPanel } from 'src/components/ui/TabPanel';
import InsuranceTable from './insurance-table';
import GoBack from 'src/components/ui/GoBack';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import InsuranceArchivedTab from './insurance-archived-table';
import { handleResetFilters } from './config/InsuranceSlice';
import { GetInsuranceCompanies } from './config/InsuranceApi';

const PayerMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { insuranceCompaniesList, payersFilters } = useSelector((state) => state.InsuranceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies, insurance_policies } = roleHasPermissionList;

  const [show1, setShow1] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [menu1, setMenu1] = useState(null);

  const handleReset = () => {
    console.log("text")
    dispatch(handleResetFilters());
    dispatch(GetInsuranceCompanies({
      start_point: 0,
      limit: 10,
      company_type:
        payersFilters?.customer_id?.customer_type === 'TPA' ? payersFilters?.customer_id?.customer_type : '',
      status: payersFilters?.status || '',
      code: payersFilters?.code || '',
      customer_type: '',
      tpa_id: payersFilters?.tpa_id?.insurance_information?.id || '',
      customer_id: payersFilters?.customer_id?.id || '',
    }))

  }

  return (
    <>
      {/* <InsuraneBoard /> */}
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance-dashboard" />
          {t('Payers')}
        </HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={handleReset}>
            <FilterAltOffIcon />
          </IconButton>
          {insurance_companies?.add && (
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => navigate('/payers-add')}
            />
          )}
          <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <InsuranceTable isShow={isShow} setIsShow={setIsShow} />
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

export default PayerMain;
