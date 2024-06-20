import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CashServiceOrder from '../cash-service-order';
import InsuranceServiceOrder from '../insurance-service-order';
import CreditServiceOrder from '../credit-service-order';

const AddUpdateServiceOrder = () => {
  const { id } = useParams();
  const { fetchObj } = useSelector((state) => state?.ServiceOrderSlice);

  return (
    <>
      {/* <CreditServiceOrder /> */}

      {fetchObj?.patient_id?.bill_type === 'Insurance' ? (
        <InsuranceServiceOrder />
      ) : fetchObj?.patient_id?.bill_type === 'Credit' ? (
        <CreditServiceOrder />
      ) : fetchObj?.patient_id?.bill_type === 'Cash' ? (
        <CashServiceOrder />
      ) : (
        // <CreditServiceOrder />
        <InsuranceServiceOrder />
      )}
    </>
  );
};

export default AddUpdateServiceOrder;
