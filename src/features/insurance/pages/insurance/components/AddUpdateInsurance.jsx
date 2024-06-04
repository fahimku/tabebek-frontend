import { Grid, ToggleButton } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/system';
import MuiToggle from '../../../../../components/ui/MuiToggle';
import InsuranceServices from './InsuranceServices';
import { Tabs, Tab, Typography } from '@mui/material';

import Classes from './Classes';
import CustomerDetail from './CustomerDetail';
import InsuranceCompanyDetails from './InsuranceCompanyDetails';
import InsurancePackages from './InsurancePackages';
import InsuranceMedicines from './InsuranceMedicines';
import InsuranceOthers from './InsuranceOthers';
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import TabViewComponent from 'src/components/ui/TabViewComponent';

const AddUpdateInsurance = () => {
  const [value, setValue] = useState(0);
  const [check, setCheck] = useState(0);
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector((state) => state.InsuranceSlice);

  const handleTabChange = (event, newValue) => {
    setCheck(newValue);
  };
  const contentArr = [
    {
      label: 'Details',
      isDisabled: false,
      component: (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <InsuranceCompanyDetails />
          </Grid>
          {/* <Grid item xs={12} lg={5}>
            <CustomerDetail />
          </Grid> */}
        </Grid>
      ),
    },
    { label: 'Classes', isDisabled: !id, component: (id || viewSingleInsuranceCompany?.id) && <Classes /> },
    {
      label: 'Services',
      isDisabled: !id,
      component:
        id || viewSingleInsuranceCompany?.id ? (
          <>
            <Grid container spacing={0}>
              <Grid item xs={12}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                  <Tabs value={check} onChange={handleTabChange}>
                    <Tab label={`${t('services')}`} />
                    <Tab label={`${t('packages')}`} />
                    <Tab label={`${t('medicines')}`} />
                    <Tab label={`${t('others')}`} />
                  </Tabs>
                </Box>
                {check === 0 && <InsuranceServices />}
                {check === 1 && <InsurancePackages />}
                {check === 2 && <InsuranceMedicines />}
                {check === 3 && <InsuranceOthers />}
              </Grid>
            </Grid>
          </>
        ) : (
          <></>
        ),
    },
    {
      label: 'General Documents',
      isDisabled: !id,
      component: (id || viewSingleInsuranceCompany?.id) && (
        <GeneralDocuments
          type="insurance_creditor_company_document"
          idFromCom={id || viewSingleInsuranceCompany?.id}
          compType="insurance"
        />
      ),
    },
  ];

  return (
    <Box>
      <Box item xs={12}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/payers" />
            {t(id ? 'Update Payer' : 'Add Payer')}
          </HeadTitle>
        </TitleWrapper>
      </Box>

      <TabViewComponent {...{ contentArr, value, setValue }} />
    </Box>
  );
};

export default AddUpdateInsurance;
