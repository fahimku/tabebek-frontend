import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, IconButton, MenuItem } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import PrintComponent from 'src/components/ui/PrintComponent';
import { ViewServiceOrder } from './config/PatientServiceOrderApi';
import PatientServiceOrderPrint from './service-order-prints';
import { cashSingleFooterCalc } from 'src/features/billing-new/service-orders/cash-service-order/cash-so-single-detail';

const PatientServicesOrderAction = ({ row }) => {
  const dispatch = useDispatch();
  const { patientData } = useSelector((s) => s.PatientAuthSlice);
  const [menu, setMenu] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);

  const handleSinglePrint = () => {
    dispatch(ViewServiceOrder(row.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const fCalc = cashSingleFooterCalc(newObj);

          if (newObj?.so_section === 'Multiple') {
            // const obj = {
            //   ...newObj,
            //   bill_services: cashMultiStaffList,
            //   fCalc,
            // };
            // setPrintableObj(obj);
            // setOpenPrint(true);
          } else {
            setTimeout(() => {
              setPrintAbleInvoice({
                ...newObj,
                fCalc,
              });
              setOpenPrint(true);
            }, 500); // 0.5 second delay
          }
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
            <PatientServiceOrderPrint
              printObj={printAbleInvoice}
              printedName={`${patientData?.first_name || ''} ${patientData?.middle_name || ''} ${patientData?.family_name || ''}`}
            />
          }
        />
      )}
    </>
  );
};

export default PatientServicesOrderAction;
