import { Grid } from '@mui/material';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import CreditSOAssignedItemsWithDocs from './CreditSOAssignedItemsWithDocs';
import CreditSOFooterCalc from '../CreditSOFooterCalc';
import { LoadingButton } from '@mui/lab';

const CreditSOMultiPractitioners = ({ handleInsSOView }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { serviceOrderStatus, soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { creditDocsWithItems, soCreditLoading } = useSelector((state) => state?.CreditServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order } = roleHasPermissionList;

  var isSaveDisable =
    !soPatient?.patient_id?.id ||
    !creditDocsWithItems[0]?.staff_id ||
    !creditDocsWithItems[0]?.srAndPkgList?.length > 0;

  const handleCreditSO = () => {};

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Items')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12}>
        <CreditSOAssignedItemsWithDocs handleInsSOView={handleInsSOView} />
      </Grid>
      <CreditSOFooterCalc />
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soCreditLoading}
              type="button"
              disabled={isSaveDisable}
              width="9rem"
              variant="contained"
              onClick={() => handleCreditSO('Approved')}
            >
              {t('save_as_approve')}
            </LoadingButton>
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <LoadingButton
                loading={soCreditLoading}
                type="button"
                disabled={isSaveDisable}
                width="9rem"
                variant="contained"
                onClick={() => handleCreditSO('Draft')}
              >
                {t('save_as_draft')}
              </LoadingButton>
            )
          )}
        </Grid>
      )}
    </>
  );
};

export default CreditSOMultiPractitioners;

export const CreditSingleFooterCalc = (singleObj) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var availed_sess = 0;
  var amtnew = '';
  var inv_availed_amt = 0;
  var pTotal = parseFloat(singleObj?.invoice_receipt || 0);
  var netTotal = parseFloat(singleObj?.cash_so_information?.net_amount || 0);

  var soRecipt =
    parseFloat(singleObj?.cash_so_information?.credit_applied) +
    parseFloat(singleObj?.cash_so_information?.receipt_amount);
  var recPaid = pTotal + soRecipt;
  var value1 = netTotal - recPaid;
  var pendingTotal = recPaid >= netTotal ? 0 : value1;

  singleObj?.bill_services?.map((item) => {
    if (item?.type === 'Service') {
      var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
      // availed amount=> based on appointment invoice qty
      const singleAvailAmt = Number(item?.consume_quantity || 0) - Number(item?.credit_note_qty || 0);
      availed_sess += singleAvailAmt;
      availed_amt += singleAvailAmt * singlePrice;
      // for patient balance => based on invoice (no link with appointment koi laan dan ni)
      var inv_availed_sess = Number(item?.inv_quantity || 0) - Number(item?.credit_note_qty || 0);
      inv_availed_amt += inv_availed_sess * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
          // availed amount=> based on appointment invoice qty
          const singleAvailAmt = Number(innerItem?.consume_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
          availed_sess += singleAvailAmt;
          availed_amt += singleAvailAmt * singlePrice || 0;
          // for patient balance => based on invoice (no link with appointment koi laan dan ni)
          var inv_availed_sess = Number(innerItem?.inv_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
          inv_availed_amt += inv_availed_sess * singlePrice || 0;
        });
    }
  });
  balance_amt = parseFloat(singleObj?.grand_total) - availed_amt;
  // console.log({
  //   balance_amt,
  //   availed_amt,
  //   gtoala: singleObj?.grand_total,
  //   inv_availed_amt,
  //   recPaid,
  // });

  if (recPaid >= inv_availed_amt) {
    var pAmt = recPaid - inv_availed_amt;
    amtnew = pAmt > 0 ? `(${pAmt})` : '-';
  } else {
    var pAmt = parseFloat(inv_availed_amt) - recPaid;
    amtnew = pAmt > 0 ? `${pAmt}` : '-';
  }
  return { availed_sess, availed_amt, balance_amt, amtnew, pendingTotal, recPaid };
};
