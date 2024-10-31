import React from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CashInvoice from '../cash-invoice';
import InsuranceInvoice from '../insurance-invoice';
import CreditInvoice from '../credit-invoice';

const AddUpdateInvoice = () => {
  const { state } = useLocation();
  const { invoicePatientObj } = useSelector((state) => state?.InvoiceSlice);

  const pType = state?.billType || invoicePatientObj?.bill_type;
  // console.log(state?.billType);

  return (
    <>
      <CashInvoice />
      {/* {pType === 'Insurance' ? (
        <InsuranceInvoice />
      ) : pType === 'Credit' ? (
        <CreditInvoice />
      ) : pType === 'Cash' ? (
        <CashInvoice />
      ) : (
        <CashInvoice />
      )} */}
    </>
  );
};

export default AddUpdateInvoice;
