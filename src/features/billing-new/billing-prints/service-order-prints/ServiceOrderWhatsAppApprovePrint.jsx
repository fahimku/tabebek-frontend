import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';

import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import PrintComponent from 'src/components/ui/PrintComponent';
import ServiceOrderApprovedPrint from './ServiceOrderApprovedPrint';
import {
  GetApprovedServiceOrderView,
  GetApprovedServiceOrderWhatsappViewPrint,
} from '../../service-orders/config/ServiceOrderApi';
import { handlePrintObjectServiceOrderView, handleSOPatient } from '../../service-orders/config/ServiceOrderSlice';
import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { cashSingleFooterCalc } from '../../service-orders/cash-service-order/cash-so-single-detail';

const ServiceOrderWhatsAppApprovePrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const { practitionerList, singleServiceOrderObj, selectedItemsList, footerTotalObj, soLoading, cashSOLogsArr } =
    useSelector((state) => state.CashServiceOrderSlice);
  const { serviceOrderStatus, soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const [printableObj, setPrintableObj] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSOView = () => {
    setLoading(true);
    dispatch(GetApprovedServiceOrderWhatsappViewPrint(id))
      // dispatch(GetApprovedServiceOrderView(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(handlePrintObjectServiceOrderView(newObj));

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: newObj?.bill_services,
              };
              setPrintableObj(obj);
            }, 1000); // 1 second delay
          } else {
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: newObj?.bill_services,
              };
              setPrintableObj(obj);
            }, 1000); // 1 second delay
          }
          setLoading(false);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    handleSOView();
  }, []);

  return (
    <>
      <WhatsAppPrint
        child={
          <ServiceOrderApprovedPrint
            printObj={printableObj}
            footerTotalObj={cashSingleFooterCalc(printableObj)}
            printedName={'israil'}
          />
        }
        loading={loading}
      />
    </>
  );
};
export default ServiceOrderWhatsAppApprovePrint;
