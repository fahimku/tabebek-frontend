import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import ServiceOrderApprovedPrint from './ServiceOrderApprovedPrint';
import { GetApprovedServiceOrderWhatsappViewPrint } from '../../service-orders/config/ServiceOrderApi';
import { handlePrintObjectServiceOrderView, handleSOPatient } from '../../service-orders/config/ServiceOrderSlice';
import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { cashMultipleFooterCalc } from '../../service-orders/cash-service-order/cash-so-multi-detail';

const ServiceOrderWhatsAppApprovePrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [printableObj, setPrintableObj] = useState(null);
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
                so_type: newObj?.so_section,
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
            footerTotalObj={cashMultipleFooterCalc(printableObj)}
            printedName={'israil'}
          />
        }
        loading={loading}
      />
    </>
  );
};
export default ServiceOrderWhatsAppApprovePrint;
