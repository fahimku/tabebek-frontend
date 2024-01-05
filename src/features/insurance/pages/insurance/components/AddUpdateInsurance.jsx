import { Grid, ToggleButton } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/system';
import MuiToggle from '../../../../../components/ui/MuiToggle';
import InsuranceServices from './InsuranceServices';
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

  const contentArr = [
    {
      label: 'Details',
      component: (
        <Grid container spacing={3}>
          <Grid item xs={12} lg={7}>
            <InsuranceCompanyDetails />
          </Grid>
          <Grid item xs={12} lg={5}>
            <CustomerDetail />
          </Grid>
        </Grid>
      ),
    },
    { label: 'Classes', component: (id || viewSingleInsuranceCompany?.id) && <Classes /> },
    {
      label: 'Services',
      component:
        id || viewSingleInsuranceCompany?.id ? (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <GoBack to="/insurance" />
                <HeadTitle>{t('services')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Box mt={3}>
              <MuiToggle>
                <ToggleButton value="active" onClick={() => setCheck(0)}>
                  {t('services')}
                  {/* <sub>{`(${servicesList?.total_active_service})`}</sub> */}
                </ToggleButton>
                <ToggleButton value="packages" onClick={() => setCheck(1)}>
                  {t('packages')}
                  {/* <sub>{`(${servicesList?.total_archived_service})`}</sub> */}
                </ToggleButton>
                <ToggleButton value="medicines" onClick={() => setCheck(2)}>
                  {t('medicines')}
                  {/* <sub>{`(${servicesList?.total_active_service})`}</sub> */}
                </ToggleButton>
                <ToggleButton value="others" onClick={() => setCheck(3)}>
                  {t('others')}
                  {/* <sub>{`(${servicesList?.total_archived_service})`}</sub> */}
                </ToggleButton>
              </MuiToggle>
              {check === 0 ? <InsuranceServices /> : null}
              {check === 1 ? <InsurancePackages /> : null}
              {check === 2 ? <InsuranceMedicines /> : null}
              {check === 3 ? <InsuranceOthers /> : null}
            </Box>
          </>
        ) : (
          <></>
        ),
    },
    {
      label: 'General Documents',
      component: (id || viewSingleInsuranceCompany?.id) && (
        <GeneralDocuments
          type="insurance_creditor_company_document"
          idFromCom={id || viewSingleInsuranceCompany?.id}
          compType="insurance"
        />
      ),
    },
  ];

  return <TabViewComponent {...{ contentArr, value, setValue }} />;
};

export default AddUpdateInsurance;
