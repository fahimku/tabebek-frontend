import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import ServiceOrderDraftPrint from './ServiceOrderDraftPrint';
import { DraftSOPrint } from '../../service-orders/config/ServiceOrderApi';
import WhatsAppPrint from 'src/components/ui/PrintComponent/WhatsAppPrint';
import { provider_types } from 'src/services/shared/SharedObjects';
import { SOCashItemsCalc } from '../../service-orders/cash-service-order/utills';

const ServiceOrderWhatsAppDraftPrint = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [printableObj, setPrintableObj] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [fObj, setFObj] = React.useState(null);

  const handleSODraft = () => {
    setLoading(true);
    dispatch(
      DraftSOPrint({
        hashId: id,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          handleCashSOPrintData(newObj);
        } else {
          setLoading(false);
        }
      });
  };

  const handleCashSOPrintData = (newObj) => {
    var finalList = [];
    var combinObj = {
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      before_vat: 0,
      vat: 0,
      citizen_vat_exemption: 0,
      net_amount: 0,
    };
    newObj?.practitioners?.map((docItem) => {
      const billArr = [];
      const dType = provider_types?.find((i) => i?.value === docItem?.type);
      newObj?.bill_services?.forEach((i) => {
        if (
          i?.staff_id == docItem?.staff_id ||
          (i?.services?.length > 0 && i?.services[0]?.staff_id == docItem?.staff_id)
        ) {
          if (i?.type === 'Service') {
            billArr.push({
              ...i,
              discount: i?.implement_discount,
              discount_amount: i?.implement_discount_amount,
            });
          } else {
            var pArr = [];
            i?.services?.map((pItem) => {
              pArr.push({
                ...pItem,
                discount: pItem?.implement_discount,
                discount_amount: pItem?.implement_discount_amount,
              });
            });
            billArr.push({
              ...i,
              services: pArr,
            });
          }
        }
      });
      // if (newObj?.products?.length > 0) {
      //   newObj?.products?.forEach((i) => {
      //     var uomObj = i?.unit_types?.find((j) => j?.unit_type_id === i?.unit_type_id);
      //     productArr.push({
      //       ...i,
      //       unit_type: uomObj,
      //       type: 'Product',
      //     });
      //   });
      // }

      const { newArr, footerObj } = SOCashItemsCalc(billArr, newObj?.patient_information?.id_type);
      var obj = {
        staff_id: docItem?.staff_information || '',
        staff_type: dType,
        specialty_id: docItem?.speciality_information,
        sub_specialty_id: docItem?.sub_speciality_information,
        spList: [],
        srAndPkgList: newArr,
      };
      finalList = [...finalList, obj];
      combinObj = {
        quantity: combinObj?.quantity + footerObj?.quantity,
        gross_amount: combinObj?.gross_amount + footerObj?.gross_amount,
        discount_amount: combinObj?.discount_amount + footerObj?.discount_amount,
        before_vat: combinObj?.before_vat + footerObj?.before_vat,
        vat: combinObj?.vat + footerObj?.vat,
        citizen_vat_exemption: combinObj?.citizen_vat_exemption + footerObj?.citizen_vat_exemption,
        net_amount: combinObj?.net_amount + footerObj?.net_amount,
      };
    });
    const pObj = {
      ...newObj,
      bill_services: finalList,
    };

    setTimeout(() => {
      setFObj(combinObj);
      setPrintableObj(pObj);
      setOpenPrint(true);
      setLoading(false);
    }, 1000); // 1 second delay
  };

  useEffect(() => {
    handleSODraft();
  }, []);

  return (
    <>
      {openPrint && (
        <WhatsAppPrint
          child={<ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={fObj} printedName={''} />}
          loading={loading}
        />
      )}
    </>
  );
};
export default ServiceOrderWhatsAppDraftPrint;
