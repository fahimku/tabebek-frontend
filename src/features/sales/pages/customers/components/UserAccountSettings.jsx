import React, { useEffect, useState } from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAccountSettingType,
  getChartAccountsDropdown,
  addUpdateAccountSetting,
} from 'src/features/accounts/config/AccountsApi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useParams } from 'react-router-dom';
import AccountSettingDynamicFields from 'src/components/ui/AccountSetting';

const UserAccountSettings = () => {
  const dispatch = useDispatch();
  const { accountSettingsTypes, chartAccountsDropdown } = useSelector((state) => state.AccountsSlice);
  const [initialFormValues, setInitialFormValues] = useState({});
  const { id: userID } = useParams();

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
          customer_id: userID,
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
        type: 'Customer',
        customer_id: userID,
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
        <HeadTitle>Account Settings</HeadTitle>
      </TitleWrapper>
      <AccountSettingDynamicFields data={accountSettingsTypes} formik={formik} dropDownData={chartAccountsDropdown} />
    </>
  );
};

export default UserAccountSettings;
