import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, IconButton, MenuItem } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useDispatch } from 'react-redux';
import { PrintSingleAppointment, ViewAppointment } from '../appointments/config/PatientAptApi';
import PrintComponent from 'src/components/ui/PrintComponent';
import PatientPrintApt from './print';
import { handleOpenAptModel } from '../appointments/config/PatientAptSlice';
import { useNavigate } from 'react-router-dom';

import { PrintInvoice } from './config/PatientInvoiceApi';
import PtInvoicePrint from './print';


const PatientInvoiceAction = ({ row }) => {
  const dispatch = useDispatch();
  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const [menu, setMenu] = useState(null);
  const [invoiceData, setInvoiceData] = useState(null);
  const navigate = useNavigate();

  const handlePatientApptEdit = () => {
    setMenu(null);

    dispatch(ViewAppointment(row.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(handleOpenAptModel(true));
        }
      });
  };

  const handleSinglePrint = () => {
    setMenu(null);
    dispatch(PrintInvoice(row.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setInvoiceData(data?.data);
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
            <MenuItem onClick={() => navigate(`view-invoice/${row.id}`)}>{t('view')}</MenuItem>

            <MenuItem onClick={() => handlePatientApptEdit()}>Edit</MenuItem>
            <MenuItem onClick={() => handleSinglePrint()}>{t('print')}</MenuItem>
          </DropDown>
        )}
      </Box>
      {invoiceData && (
        <PrintComponent
          text={t('print')}
          onPrintOpen={() => setInvoiceData(null)}
          child={
            <PtInvoicePrint
              invoice={invoiceData}
              printedName={`${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}`}
            />
          }
        />
      )}
    </>
  );
};

export default PatientInvoiceAction;
