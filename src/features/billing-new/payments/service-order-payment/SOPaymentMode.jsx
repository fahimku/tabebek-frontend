import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import ModesOfPayment from '../../components/ModesOfPayment';

const SOPaymentMode = ({ handleAdded }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);

  return (
    <>
      <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
    </>
  );
};

export default SOPaymentMode;
