import React, { useEffect, useState } from 'react';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAccountSettingType,
  getChartAccountsDropdown,
  addUpdateAccountSetting,
} from 'src/features/accounts/config/AccountsApi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { addUpdateInventorySetting, GetInventoryAccounts } from '../config/ServicesApi';
import InventorySettingDynamicFields from './InventorySettingDynamicFields';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import LogsComponent from './LogsComponent';

const InventoryAccountSetting = () => {
  const dispatch = useDispatch();
  const { accountSettingsTypes, chartAccountsDropdown } = useSelector((state) => state.AccountsSlice);
  const { inventoryAccountData } = useSelector((state) => state.ServiceSlice);
  const [initialFormValues, setInitialFormValues] = useState({});

  useEffect(() => {
    if (inventoryAccountData && inventoryAccountData?.account?.length > 0) {
      const initialValues = {};
      inventoryAccountData?.account.forEach((type) => {
        initialValues[`selectedOption_${type.id}`] = type;
      });
      setInitialFormValues(initialValues);
    }
  }, [inventoryAccountData]);

  const validationSchema = Yup.object().shape(
    inventoryAccountData && inventoryAccountData?.account?.reduce((acc, type) => {
      acc[`selectedOption_${type.id}`] = Yup.object().shape({
        id: Yup.string().required(`Please select an option for ${type.keyword}`),
      });
      return acc;
    }, {})
  );

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: initialFormValues,
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      console.log(values,"values");

      setSubmitting(true);
      let data = dispatch(
        addUpdateInventorySetting({
          comment: "",
          activity_log: null,
          account:
            values &&
            Object.keys(values).length > 0 &&
            Object.keys(values).map((v) => {
              return { 
                account_id: values[v].account_id, 
                keyword: values[v].keyword
              };
            })
        })
      )
        .unwrap()
        .then((res) => {
          setSubmitting(false);
        })
        .catch((err) => {
          setSubmitting(false);
        });
    },
  });

  useEffect(() => {
    // dispatch(
    //   getAccountSettingType({
    //     type: 'Customer',
    //     customer_id: userID,
    //   })
    // );
    dispatch(getChartAccountsDropdown(''));
    dispatch(GetInventoryAccounts());
  }, []);

  useEffect(() => {
    if(inventoryAccountData) {
      inventoryAccountData?.account?.length > 0 &&
      inventoryAccountData?.account.forEach((type) => {
          formik.setFieldValue(`selectedOption_${type.id}`, type);
        });
    }
    
  }, [inventoryAccountData?.account?.length > 0]);

  return (
    <>
      {/* <TitleWrapper>
        <HeadTitle>Account Settings</HeadTitle>
      </TitleWrapper> */}
      <InventorySettingDynamicFields 
        data={inventoryAccountData?.account || []} 
        formik={formik}
        dropDownData={chartAccountsDropdown} 
      />

      <Grid item xs={12} marginTop={4}>
        <AccordionStyle>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
            <HeadTitle>Logs</HeadTitle>
          </AccordionSummary>
          <AccordionDetails>
            <LogsComponent />
          </AccordionDetails>
        </AccordionStyle>
      </Grid>
    </>
  );
};

export default InventoryAccountSetting;
