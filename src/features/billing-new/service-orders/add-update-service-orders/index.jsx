import React, { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CashServiceOrder from '../cash-service-order';
import InsuranceServiceOrder from '../insurance-service-order';
import CreditServiceOrder from '../credit-service-order';
import { PatientCredit } from 'src/features/patients/config/PatientApi';

const AddUpdateServiceOrder = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const { fetchObj, singleServiceOrderObj } = useSelector((state) => state?.ServiceOrderSlice);
  


  const pType = state?.billType || fetchObj?.patient_id?.bill_type;

  useEffect(() => {
    if (id && pType === 'Credit') {
      dispatch(PatientCredit(fetchObj?.patient_id?.id));
    }
  }, []);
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
