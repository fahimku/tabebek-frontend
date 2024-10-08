import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, IconButton, MenuItem } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import PrintComponent from 'src/components/ui/PrintComponent';
import PaymentPrint from './payment-prints/PaymentPrint';
import { containsOnlyNumbers } from 'src/constants/helper';
import { ViewPayReceipt, ViewReceipt, ViewSoReceipt } from './config/PatientPaymentsApi';

const PatientPaymentAction = ({ row }) => {
  const dispatch = useDispatch();
  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const [menu, setMenu] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleSinglePrint = () => {
    dispatch(
      row?.section === 'Pay'
        ? ViewPayReceipt(row?.id)
        : row?.section === 'Service Order'
          ? ViewSoReceipt(row?.id)
          : ViewReceipt(row?.id)
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
          setTimeout(() => {
            setOpenPrint(true);
          }, 500);
        }
      });
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <IconButton
          onClick={(event) => {
            setMenu(event.currentTarget);
          }}
        >
          <MoreVertIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>

            <MenuItem onClick={() => handlePatientApptEdit()}>View</MenuItem>
            <MenuItem onClick={() => handleSinglePrint()}>{t('print')}</MenuItem>

            
           
          </DropDown>
        )}
      </Box>
      {openPrint && printAbleInvoice && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={
            <PaymentPrint
              invoice={printAbleInvoice}
              printedName={`${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}`}
            />
          }
        />
      )}
    </>
  );
};

export default PatientPaymentAction;
