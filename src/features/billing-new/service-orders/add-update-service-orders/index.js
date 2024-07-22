import React from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CashServiceOrder from '../cash-service-order';
import InsuranceServiceOrder from '../insurance-service-order';
import CreditServiceOrder from '../credit-service-order';

const AddUpdateServiceOrder = () => {
  const { state } = useLocation();
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const pType = state?.billType || soPatient?.patient_id?.bill_type;
  // console.log(state?.billType, soPatient?.patient_id?.bill_type);

  return (
    <>
      {pType === 'Insurance' ? (
        <InsuranceServiceOrder />
      ) : pType === 'Credit' ? (
        <CreditServiceOrder />
      ) : pType === 'Cash' ? (
        <CashServiceOrder />
      ) : (
        <CashServiceOrder />
      )}
    </>
  );
};

export default AddUpdateServiceOrder;
