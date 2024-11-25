import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import ServiceOrderApprovedPrint from './ServiceOrderApprovedPrint';
import { GetApprovedServiceOrderWhatsappViewPrint } from '../../service-orders/config/ServiceOrderApi';
import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { cashMultipleFooterCalc } from '../../service-orders/cash-service-order/cash-so-multi-detail';
import { provider_types } from 'src/services/shared/SharedObjects';

const ServiceOrderWhatsAppApprovePrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [printableObj, setPrintableObj] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);

  const handleSOView = () => {
    setLoading(true);
    dispatch(GetApprovedServiceOrderWhatsappViewPrint(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var finalList = [];
          newObj?.practitioners?.map((docItem) => {
            const dType = provider_types?.find((i) => i?.value === docItem?.type);
            const findSp = {
              ...docItem?.speciality_information,
              speciality_name: docItem?.speciality_information?.name,
            };
            const billArr = [];
            newObj?.bill_services?.forEach((i) => {
              if (i?.staff_id == docItem?.staff_id) {
                billArr.push(i);
              }
            });
            var obj = {
              staff_id: docItem?.staff_information || '',
              staff_type: dType,
              specialty_id: findSp,
              sub_specialty_id: docItem?.sub_speciality_information,
              spList: [],
              srAndPkgList: billArr,
            };

            finalList = [...finalList, obj];
            const fCalc = cashMultipleFooterCalc(newObj);
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: finalList,
                fCalc,
              };
              setPrintableObj(obj);
              setOpenPrint(true);
              setLoading(false);
            }, 1000); // 1 second delay
          });
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    handleSOView();
  }, []);

  return (
    <>
      {openPrint && (
        <WhatsAppPrint
          child={<ServiceOrderApprovedPrint printObj={printableObj} printedName={''} />}
          loading={loading}
        />
      )}
    </>
  );
};
export default ServiceOrderWhatsAppApprovePrint;
