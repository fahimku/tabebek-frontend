import { Box, Grid, MenuItem } from '@mui/material';
import React, { useEffect } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { invoiceWrapper } from '../../components/Invoices';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import MuiSelect from 'src/components/form/MuiSelect';
import AddupdatePerformaInvoice from './AddUpdatePerformaInvoice';
import AddUpdateDirectInvoice from '../add-update-direct-invoice/AddUpdateDirectInvoice';

const AddSimpleInvoice = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const invoiceType = state?.invoiceType;
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_advance_receipt } = roleHasPermissionList;

  const [invType, setInvType] = useState();

  useEffect(() => {
    if (invoiceType) {
      setInvType(invoiceType);
    } else {
      setInvType('Patient');
    }
  }, [invoiceType]);

  const handleInvType = (newValue) => {
    setInvType(newValue);
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/billings/1" />
            {id ? t('Update Tax Invoice') : t('New Tax Invoice')}
          </HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <PermissionsGate access={billing_advance_receipt?.add}>
          <Grid container spacing={2} marginTop={0}>
            <Grid item xs={12} md={7}>
              <MuiSelect
                name="InvType"
                label={t('Invoice Type')}
                disabled={id}
                isRequired={false}
                value={invType || invoiceType}
                changeHandler={(newValue) => handleInvType(newValue)}
              >
                {typeList?.map((item) => (
                  <MenuItem value={item}>{t(item)}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
          </Grid>
        </PermissionsGate>
        {invType === 'Patient' && <AddUpdateDirectInvoice />}

        {invType === 'Customer' && <AddupdatePerformaInvoice />}
      </Box>
    </>
  );
};

export default AddSimpleInvoice;

const typeList = ['Patient', 'Customer'];
