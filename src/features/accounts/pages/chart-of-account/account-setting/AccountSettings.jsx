import React, { useEffect, useState } from 'react';
import { Grid, Button } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { useDispatch, useSelector } from 'react-redux';
import { getAccountSettingType, getChartAccountsDropdown, addUpdateAccountSetting } from '../../../config/AccountsApi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import AccountSettingDynamicFields from 'src/components/ui/AccountSetting';

const AccountSettings = () => {
  const dispatch = useDispatch();
  const { accountSettingsTypes, chartAccountsDropdown } = useSelector((state) => state.AccountsSlice);
  const [initialFormValues, setInitialFormValues] = useState({});

  useEffect(() => {
    if (accountSettingsTypes.length > 0) {
      const initialValues = {};
      accountSettingsTypes.forEach((type) => {
        initialValues[`selectedOption_${type.id}`] = type;
      });
      setInitialFormValues(initialValues);
    }
  }, [accountSettingsTypes]);

  const validationSchema = Yup.object().shape(
    accountSettingsTypes.reduce((acc, type) => {
      acc[`selectedOption_${type.id}`] = Yup.object().shape({
        id: Yup.string().required(`Please select an option for ${type.keyword}`),
      });
      return acc;
    }, {})
  );

  const formik = useFormik({
    initialValues: initialFormValues,
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      setSubmitting(true);
      let data = dispatch(
        addUpdateAccountSetting({
          customer_id: '',
          settings:
            values &&
            Object.keys(values).length > 0 &&
            Object.keys(values).map((v) => {
              return { account_id: values[v].id, type_id: v.split('_')[1] };
            }),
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
    dispatch(
      getAccountSettingType({
        type: 'Setting',
        customer_id: '',
      })
    );
    dispatch(getChartAccountsDropdown(''));
  }, []);

  useEffect(() => {
    accountSettingsTypes.length > 0 &&
      accountSettingsTypes.forEach((type) => {
        formik.setFieldValue(`selectedOption_${type.id}`, type?.account_information);
      });
  }, [accountSettingsTypes.length > 0]);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/accounts" />
          Account Settings
        </HeadTitle>
      </TitleWrapper>
      <AccountSettingDynamicFields data={accountSettingsTypes} formik={formik} dropDownData={chartAccountsDropdown} />
    </>
  );
};

export default AccountSettings;
