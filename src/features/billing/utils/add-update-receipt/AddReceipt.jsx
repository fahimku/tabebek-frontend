import { Box } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { invoiceWrapper } from '../../components/Invoices';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import { useState } from 'react';
import AddUpdateSimpleReceipt from './simple-receipt/AddUpdateSimpleReceipt';
import AddUpdateAdvanceReceipt from './advance-receipt/AddUpdateAdvanceReceipt';
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
// import CustomAutocomplete from './AutoCompleteWithTree';

const AddReceipt = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_advance_receipt } = roleHasPermissionList;

  const [isAdvanceReceipt, setIsAdvanceReceipt] = useState(false);

  const handleAdvanceCheckBox = (newValue) => {
    setIsAdvanceReceipt(newValue);
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/billings/3" />
            {id ? t('Update Payment') : t('New Payment')}
          </HeadTitle>
        </TitleWrapper>
      </Box>
      {/* <CustomAutocomplete />/ */}
      <Box sx={invoiceWrapper}>
        <PermissionsGate access={billing_advance_receipt?.add}>
          <Box
            sx={{
              marginBottom: '1rem',
            }}
          >
            <MuiCheckBox
              name="create_advance_receipt"
              label="Advance Receipt"
              disabled={id || viewOnly}
              value={isAdvanceReceipt}
              changehandler={(newValue) => handleAdvanceCheckBox(newValue)}
            />
          </Box>
        </PermissionsGate>
        {isAdvanceReceipt ? (
          <AddUpdateAdvanceReceipt setIsAdvanceReceipt={setIsAdvanceReceipt} />
        ) : (
          <AddUpdateSimpleReceipt setIsAdvanceReceipt={setIsAdvanceReceipt} />
        )}
      </Box>
    </>
  );
};

export default AddReceipt;
